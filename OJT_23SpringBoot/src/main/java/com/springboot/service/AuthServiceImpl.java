package com.springboot.service;

import java.time.Duration;
import java.time.Instant;
import java.util.Map;
import java.util.Set;
import java.util.UUID;
import java.util.concurrent.ConcurrentHashMap;

import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.BadCredentialsException;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import com.springboot.dto.AuthResponseDto;
import com.springboot.dto.LoginRequestDto;
import com.springboot.dto.RegisterRequestDto;
import com.springboot.entity.Role;
import com.springboot.entity.UserEntity;
import com.springboot.mapper.UserMapper;
import com.springboot.repository.UserRepository;
import com.springboot.security.JwtUtil;

@Service
public class AuthServiceImpl implements AuthService {

	private static final Duration REFRESH_TTL = Duration.ofDays(7);

	private final UserRepository userRepo;
	private final PasswordEncoder passwordEncoder;
	private final AuthenticationManager authManager;
	private final JwtUtil jwtUtil;

	private record RefreshSession(String username, Instant expiresAt) {
	}

	private final Map<String, RefreshSession> refreshSessions = new ConcurrentHashMap<>();
	private final Set<String> revokedTokens = ConcurrentHashMap.newKeySet();

	public AuthServiceImpl(
			UserRepository userRepo,
			PasswordEncoder passwordEncoder,
			AuthenticationManager authManager,
			JwtUtil jwtUtil) {
		this.userRepo = userRepo;
		this.passwordEncoder = passwordEncoder;
		this.authManager = authManager;
		this.jwtUtil = jwtUtil;
	}

	@Override
	public AuthResponseDto register(RegisterRequestDto request) {
		if (request == null || request.getUsername() == null || request.getUsername().trim().isEmpty()) {
			throw new IllegalArgumentException("Username is required");
		}
		if (request.getPassword() == null || request.getPassword().trim().length() < 6) {
			throw new IllegalArgumentException("Password must be at least 6 characters");
		}

		String username = request.getUsername().trim();
		if (userRepo.existsByUsername(username)) {
			throw new IllegalArgumentException("Username already exists: " + username);
		}

		String roleName = (request.getRole() == null || request.getRole().isBlank())
				? "STUDENT"
				: request.getRole().replace("ROLE_", "").trim().toUpperCase();

		Role assignedRole;
		try {
			assignedRole = Role.valueOf(roleName);
		} catch (IllegalArgumentException ex) {
			throw new IllegalArgumentException("Invalid role: " + roleName + ". Allowed: STUDENT, TEACHER, ADMIN");
		}

		UserEntity user = UserMapper.toUserEntity(
				request,
				passwordEncoder.encode(request.getPassword()),
				assignedRole);

		UserEntity savedUser = userRepo.save(user);
		return issueTokensForUsername(savedUser.getUsername());
	}

	@Override
	public AuthResponseDto login(LoginRequestDto request) {
		authManager.authenticate(
				new UsernamePasswordAuthenticationToken(request.getUsername(), request.getPassword()));
		return issueTokensForUsername(request.getUsername());
	}

	@Override
	public AuthResponseDto issueTokensForUsername(String username) {
		UserEntity user = userRepo.findByUsername(username)
				.orElseThrow(() -> new BadCredentialsException("User not found: " + username));

		Role role = (user.getRole() != null) ? user.getRole() : Role.STUDENT;
		String accessToken = jwtUtil.generateToken(user.getUsername(), role);
		String refreshToken = createRefreshSession(user.getUsername());
		return UserMapper.toAuthResponseDto(accessToken, refreshToken, user);
	}

	@Override
	public AuthResponseDto refreshAccessToken(String refreshToken) {
		if (refreshToken == null || refreshToken.isBlank()) {
			throw new BadCredentialsException("Refresh token is missing");
		}

		RefreshSession session = refreshSessions.remove(refreshToken);
		if (session == null || Instant.now().isAfter(session.expiresAt())) {
			throw new BadCredentialsException("Invalid or expired refresh token");
		}

		return issueTokensForUsername(session.username());
	}

	@Override
	public void logout(String authHeader, String refreshToken) {
		if (refreshToken != null && !refreshToken.isBlank()) {
			refreshSessions.remove(refreshToken);
		}
		if (authHeader != null && authHeader.startsWith("Bearer ")) {
			String accessToken = authHeader.substring(7).trim();
			if (!accessToken.isEmpty()) {
				revokedTokens.add(accessToken);
			}
		}
	}

	public boolean isAccessTokenRevoked(String token) {
		return revokedTokens.contains(token);
	}

	private String createRefreshSession(String username) {
		String token = UUID.randomUUID().toString();
		refreshSessions.put(token, new RefreshSession(username, Instant.now().plus(REFRESH_TTL)));
		return token;
	}
}
