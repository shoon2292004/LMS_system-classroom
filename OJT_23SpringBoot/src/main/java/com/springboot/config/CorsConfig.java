package com.springboot.config;

// CORS configuration is now managed in SecurityConfig#corsConfigurationSource()
// so Spring Security applies it consistently to preflight, success, and 401/403 responses.
public final class CorsConfig {
	private CorsConfig() {
	}
}
