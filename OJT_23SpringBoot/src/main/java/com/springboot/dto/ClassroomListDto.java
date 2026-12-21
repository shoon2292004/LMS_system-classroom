package com.springboot.dto;

import java.time.LocalDate;

import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Getter @Setter @NoArgsConstructor @AllArgsConstructor
public class ClassroomListDto {
	private String id;
	private String className;
	private String classCode;
	private String instructor;
	private String section;
	private String subject;
	private LocalDate createdAt;
	private LocalDate updatedAt;
	private String isRole;
	
	
}
