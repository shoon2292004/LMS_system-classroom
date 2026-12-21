package com.springboot.service;

import java.util.List;

import org.springframework.stereotype.Service;

import com.springboot.dto.StudentDto;
import com.springboot.entity.StudentEntity;
import com.springboot.exception.StudentNotFoundException;
import com.springboot.mapper.StudentMapper;
import com.springboot.repository.StudentRepository;

import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;

@Slf4j
@RequiredArgsConstructor
@Service
public class StudentService {
	
	private final StudentRepository studRepo;

	public StudentDto saveStudent(StudentDto dto) {
		
		log.info("Save Student : Service Started!");
		
		StudentDto resDto = StudentMapper
				.toStudentDto(
						studRepo
						 .save(StudentMapper.toStudentEntity(dto))) ;
		log.info("Save Student : Service Completed!");
		
		return resDto;
		}
	 public List<StudentDto> getAllStudents(){
		  return StudentMapper.toStudentDtoList(studRepo.findAll());
		 }
	 public StudentDto getById(Integer id) {
		 StudentEntity student = studRepo
				 .findById(id)
				 .orElseThrow(() -> new StudentNotFoundException("Student Not Found"));
		 return StudentMapper.toStudentDto(student);
	 }
	 
	 public StudentDto updateStudent(StudentDto dto) {
		 StudentEntity student = studRepo
				 .findById(dto.getId())
				 .orElseThrow(() -> new StudentNotFoundException("Student Not Found"));
		 
		 student.setName(dto.getName());
		 
		 return StudentMapper.toStudentDto(
				 studRepo.save(student));
	 }
	 public void deleteStudent(Integer id) {
		 StudentEntity student = studRepo
				 .findById(id)
				 .orElseThrow(() -> new StudentNotFoundException("Student Not Found"));
		 
		 studRepo.delete(student);
	 }
	 
	 public StudentDto findByName(String name) {
		 return StudentMapper.toStudentDto(
				 studRepo.findByName(name)
				 .orElseThrow(() ->
				 new StudentNotFoundException("Student Not Found") ));
				 
	 }
	 
	 public StudentDto searchName(String name) {
		 return StudentMapper.toStudentDto(
				 studRepo.searchName(name)
				 .orElseThrow(() ->
				 new StudentNotFoundException("Student Not Found") ));
				 
	 }
	 
	 public int updateStudent(String name, Integer id) {
		 return studRepo.updateStudent(name, id);
		 
	 }
	 
	 public List<String> getAllNames(){
		 return studRepo.getAllNames();
	 }
}
