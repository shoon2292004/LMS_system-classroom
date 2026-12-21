package com.springboot.dto;

import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class RegisterRequestDto {
	private String username;
	private String password;
	private String role;
}
