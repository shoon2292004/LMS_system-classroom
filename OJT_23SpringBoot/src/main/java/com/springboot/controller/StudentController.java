package com.springboot.controller;

import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.springboot.dto.StudentDto;
import com.springboot.response.APIResponse;
import com.springboot.response.APIResponseBuilder;
import com.springboot.service.StudentService;

import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;

@Slf4j
@Tag(
		name ="Student Management",
		description = "Manage All Student Information"
		)

@RequiredArgsConstructor
@RestController
@RequestMapping("/student")
public class StudentController {

	private final StudentService studService;
	
	@Operation(
			summary = "Add new Student",
			description = "insert one student to database"
			
			)
	
	 @PostMapping("/create")
	 public ResponseEntity<APIResponse<StudentDto>> saveStudent(@RequestBody StudentDto dto) {

		log.info("Save Student : Request Started!");
		
		
	 StudentDto resDto = studService.saveStudent(dto);
	 APIResponse<StudentDto> response = APIResponseBuilder.success
	   (HttpStatus.CREATED.value(),
	     "Student Created Successfully!",
	     resDto);
	 
	 log.info("Save Student : Request Created!");
	 
	 return ResponseEntity.status(HttpStatus.CREATED).body(response);

	 }
	
	@Operation(
			summary = "Get All Students",
			description = "Show All Student Information"
			)
	 @GetMapping("/list")
	 public ResponseEntity<APIResponse<List<StudentDto>>> getAllStudents( StudentDto dto) {

	  List<StudentDto> list = studService.getAllStudents();
	  APIResponse<List<StudentDto>> response = APIResponseBuilder.success
	    (HttpStatus.OK.value(),
	      "Student retrived Successfully!",
	      list);

	  return ResponseEntity.ok(response);
	 }

	@GetMapping("/getbyid/{id}")
	public ResponseEntity<StudentDto> getById(@PathVariable("id") Integer id) {
		StudentDto resDto = studService.getById(id);
		return ResponseEntity.ok(resDto);
	}

	@PutMapping("/update")
	public StudentDto update(@RequestBody StudentDto dto) {
		return studService.updateStudent(dto);
	}

	@DeleteMapping("/delete/{id}")
	public ResponseEntity<Void> deleteStudent
	(@PathVariable("id") Integer id) {
		studService.deleteStudent(id);
		return ResponseEntity.noContent().build();
	}

	@GetMapping("/findbyname")
	public StudentDto findByName(@RequestParam String name) {
		return studService.findByName(name);
	}

	@GetMapping("/searchname")
	public StudentDto searchName(@RequestParam String name) {
		return studService.searchName(name);
	}

	@PostMapping("/update_student")
	public int updateStudent(@RequestBody StudentDto dto) {
		return studService.updateStudent(dto.getName(), dto.getId());
	}

	@GetMapping("/getallnames")
	public List<String> getAllNames() {
		return studService.getAllNames();
	}
}
