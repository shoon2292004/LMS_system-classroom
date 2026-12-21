package com.springboot.controller;

import java.util.Map;

import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseCookie;
import org.springframework.http.ResponseEntity;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.CookieValue;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestHeader;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.springboot.dto.AuthResponseDto;
import com.springboot.dto.LoginRequestDto;
import com.springboot.dto.RegisterRequestDto;
import com.springboot.response.APIResponse;
import com.springboot.response.APIResponseBuilder;
import com.springboot.service.AuthService;

@RestController
@RequestMapping("/api/auth")
public class AuthController {

	private static final long REFRESH_MAX_AGE_SECONDS = 7L * 24 * 60 * 60;

	private final AuthenticationManager authManager;
	private final AuthService authService;

	public AuthController(AuthenticationManager authManager, AuthService authService) {
		this.authManager = authManager;
		this.authService = authService;
	}

	private ResponseCookie createRefreshCookie(String refreshToken, long maxAgeSeconds) {
		return ResponseCookie.from("refreshToken", refreshToken)
				.httpOnly(true)
				.secure(false) // Set true in production (HTTPS)
				.path("/api/auth")
				.maxAge(maxAgeSeconds)
				.sameSite("Lax")
				.build();
	}

	@PostMapping("/register")
	public ResponseEntity<APIResponse<AuthResponseDto>> register(@RequestBody RegisterRequestDto request) {
		AuthResponseDto created = authService.register(request);

		ResponseCookie cookie = createRefreshCookie(created.getRefreshToken(), REFRESH_MAX_AGE_SECONDS);
		created.setRefreshToken(null);

		return ResponseEntity
				.status(HttpStatus.CREATED)
				.header(HttpHeaders.SET_COOKIE, cookie.toString())
				.body(APIResponseBuilder.success(201, "Register successfully", created));
	}

	@PostMapping("/login")
	public ResponseEntity<APIResponse<AuthResponseDto>> login(@RequestBody LoginRequestDto request) {
		Authentication auth = authManager.authenticate(
				new UsernamePasswordAuthenticationToken(request.getUsername(), request.getPassword()));
		AuthResponseDto tokens = authService.issueTokensForUsername(auth.getName());

		ResponseCookie cookie = createRefreshCookie(tokens.getRefreshToken(), REFRESH_MAX_AGE_SECONDS);
		tokens.setRefreshToken(null);

		return ResponseEntity.ok()
				.header(HttpHeaders.SET_COOKIE, cookie.toString())
				.body(APIResponseBuilder.success(200, "Login successfully", tokens));
	}

	@PostMapping("/refresh")
	public ResponseEntity<APIResponse<AuthResponseDto>> refresh(
			@CookieValue(name = "refreshToken", required = false) String refreshToken) {
		AuthResponseDto refreshed = authService.refreshAccessToken(refreshToken);

		ResponseCookie newCookie = createRefreshCookie(refreshed.getRefreshToken(), REFRESH_MAX_AGE_SECONDS);
		refreshed.setRefreshToken(null);

		return ResponseEntity.ok()
				.header(HttpHeaders.SET_COOKIE, newCookie.toString())
				.body(APIResponseBuilder.success(200, "Token refreshed", refreshed));
	}

	@PostMapping("/logout")
	public ResponseEntity<APIResponse<Map<String, String>>> logout(
			@RequestHeader(value = "Authorization", required = false) String authHeader,
			@CookieValue(name = "refreshToken", required = false) String refreshToken) {
		authService.logout(authHeader, refreshToken);

		ResponseCookie cleanCookie = createRefreshCookie("", 0);

		return ResponseEntity.ok()
				.header(HttpHeaders.SET_COOKIE, cleanCookie.toString())
				.body(APIResponseBuilder.success(200, "Logged out", Map.of("status", "revoked")));
	}
}
