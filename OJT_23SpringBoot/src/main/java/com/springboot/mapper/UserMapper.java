package com.springboot.mapper;

import com.springboot.dto.AuthResponseDto;
import com.springboot.dto.RegisterRequestDto;
import com.springboot.entity.Role;
import com.springboot.entity.UserEntity;

public class UserMapper {

	private UserMapper() {
	}

	public static UserEntity toUserEntity(RegisterRequestDto request, String encodedPassword, Role role) {
		return new UserEntity(request.getUsername().trim(), encodedPassword, role);
	}

	public static AuthResponseDto toAuthResponseDto(String accessToken, String refreshToken, UserEntity user) {
		return new AuthResponseDto(accessToken, refreshToken, user.getUsername(), user.getRole());
	}
}
