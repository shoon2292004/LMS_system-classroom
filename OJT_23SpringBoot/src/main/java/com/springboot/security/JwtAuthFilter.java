package com.springboot.security;

import java.io.IOException;
import java.util.Collection;
import java.util.List;

import org.springframework.context.annotation.Lazy;
import org.springframework.http.MediaType;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.GrantedAuthority;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.web.authentication.WebAuthenticationDetailsSource;
import org.springframework.stereotype.Component;
import org.springframework.web.filter.OncePerRequestFilter;

import com.springboot.response.APIResponseBuilder;
import com.springboot.service.AuthServiceImpl;
import com.springboot.service.CustomUserDetailsService;

import jakarta.servlet.FilterChain;
import jakarta.servlet.ServletException;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import tools.jackson.databind.ObjectMapper;

@Component
public class JwtAuthFilter extends OncePerRequestFilter {

	private final JwtUtil jwtUtil;
	private final CustomUserDetailsService userDetailsService;
	private final AuthServiceImpl authService;
	private final ObjectMapper objMapper;

	public JwtAuthFilter(
			JwtUtil jwtUtil,
			CustomUserDetailsService userDetailsService,
			@Lazy AuthServiceImpl authService,
			ObjectMapper objMapper) {
		this.jwtUtil = jwtUtil;
		this.userDetailsService = userDetailsService;
		this.authService = authService;
		this.objMapper = objMapper;
	}

	@Override
	protected void doFilterInternal(
			HttpServletRequest request,
			HttpServletResponse response,
			FilterChain filterChain)
			throws ServletException, IOException {

		String authHeader = request.getHeader("Authorization");

		if (authHeader == null || !authHeader.startsWith("Bearer ")) {
			filterChain.doFilter(request, response);
			return;
		}

		String token = authHeader.substring(7).trim();
		if (token.isEmpty()) {
			filterChain.doFilter(request, response);
			return;
		}

		if (authService.isAccessTokenRevoked(token)) {
			writeUnauthorized(response, "Token has been revoked. Please log in again.");
			return;
		}

		if (!jwtUtil.isTokenValid(token)) {
			filterChain.doFilter(request, response);
			return;
		}

		String username = jwtUtil.extractUsername(token);
		if (username != null && SecurityContextHolder.getContext().getAuthentication() == null) {
			UserDetails userDetails = userDetailsService.loadUserByUsername(username);
			String roleClaim = jwtUtil.extractRole(token);
			Collection<? extends GrantedAuthority> authorities = resolveAuthorities(roleClaim, userDetails);

			UsernamePasswordAuthenticationToken authToken = new UsernamePasswordAuthenticationToken(
					userDetails, null, authorities);
			authToken.setDetails(new WebAuthenticationDetailsSource().buildDetails(request));
			SecurityContextHolder.getContext().setAuthentication(authToken);
		}

		filterChain.doFilter(request, response);
	}

	private Collection<? extends GrantedAuthority> resolveAuthorities(String roleClaim, UserDetails userDetails) {
		if (roleClaim != null && !roleClaim.isBlank()) {
			String normalized = roleClaim.startsWith("ROLE_") ? roleClaim : "ROLE_" + roleClaim.trim();
			return List.of(new SimpleGrantedAuthority(normalized));
		}
		return userDetails.getAuthorities();
	}

	private void writeUnauthorized(HttpServletResponse response, String message) throws IOException {
		response.setStatus(HttpServletResponse.SC_UNAUTHORIZED);
		response.setContentType(MediaType.APPLICATION_JSON_VALUE);
		var body = APIResponseBuilder.error(401, message);
		objMapper.writeValue(response.getOutputStream(), body);
	}
}
