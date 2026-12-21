package com.springboot.mapper;

import java.util.List;

import com.springboot.dto.StudentDto;
import com.springboot.entity.StudentEntity;

public class StudentMapper {
	
	public static StudentEntity toStudentEntity(StudentDto dto) {
		StudentEntity entity = new StudentEntity();
		entity.setId(dto.getId());
		entity.setName(dto.getName());
		//entity.setAge(dto.getAge());
		return entity;
	}
	public static StudentDto toStudentDto(StudentEntity entity) {
		StudentDto dto= new StudentDto();
		dto.setId(entity.getId());
		dto.setName(entity.getName());
		return dto;
	}
	 public static List<StudentDto> toStudentDtoList (List <StudentEntity> list) {
		  return list
		    .stream()
		    .map(StudentMapper :: toStudentDto)
		    .toList();
		 }
}
