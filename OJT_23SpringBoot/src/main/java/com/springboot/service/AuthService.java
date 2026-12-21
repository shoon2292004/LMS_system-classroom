package com.springboot.service;

import com.springboot.dto.AuthResponseDto;
import com.springboot.dto.LoginRequestDto;
import com.springboot.dto.RegisterRequestDto;

public interface AuthService {
	AuthResponseDto register(RegisterRequestDto request);

	AuthResponseDto login(LoginRequestDto request);

	AuthResponseDto issueTokensForUsername(String username);

	AuthResponseDto refreshAccessToken(String refreshToken);

	void logout(String authHeader, String refreshToken);
}
