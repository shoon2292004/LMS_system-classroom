package com.springboot.entity;

public enum Role {
	STUDENT,
	TEACHER,
	ADMIN;

	public String asAuthority() {
		return "ROLE_" + this.name();
	}
}
