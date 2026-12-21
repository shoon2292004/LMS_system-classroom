package com.springboot.dto;

import com.springboot.entity.Role;

import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class AuthResponseDto {
	private String token;
	private String refreshToken;
	private String username;
	private Role role;

	public AuthResponseDto(String token, String username, Role role) {
		this.token = token;
		this.username = username;
		this.role = role;
	}
}
