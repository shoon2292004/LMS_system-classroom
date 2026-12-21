package com.springboot.dto;


import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;
import lombok.ToString;

@NoArgsConstructor
@Getter @Setter  @ToString
public class StudentDto {
	
	
	private Integer id;
	
	private String name;
	
	public StudentDto (String name) {
		super();
		this.name = name;
	}
	
}
