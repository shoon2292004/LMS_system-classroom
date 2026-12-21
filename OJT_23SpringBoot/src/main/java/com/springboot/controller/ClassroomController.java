package com.springboot.controller;

import java.time.LocalDate;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Optional;
import java.util.UUID;
import java.util.concurrent.CopyOnWriteArrayList;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.springboot.dto.ClassroomListDto;
import com.springboot.response.APIResponse;
import com.springboot.response.APIResponseBuilder;

@RestController
@RequestMapping("/api/classrooms")
public class ClassroomController {

	private final List<ClassroomListDto> rooms = new CopyOnWriteArrayList<>(List.of(
			new ClassroomListDto("101", "OJT", "OJT101", "DMZ", "A", "Computer Science",
					LocalDate.now(), LocalDate.now(), "teacher"),
			new ClassroomListDto("102", "JWD", "JWD102", "DTDM", "B", "Web Development",
					LocalDate.now(), LocalDate.now(), "student"),
			new ClassroomListDto("103", "PFC", "PFC103", "DSMH", "C", "Project Management",
					LocalDate.now(), LocalDate.now(), "student"),
			new ClassroomListDto("104", "PFC", "PFC104", "AKHM", "D", "Software Design",
					LocalDate.now(), LocalDate.now(), "teacher")
	));

	@GetMapping("/")
	public List<ClassroomListDto> getAll() {
		return rooms;
	}

	@GetMapping("/{id}")
	public ResponseEntity<?> getById(@PathVariable("id") String id) {
		if (isInvalidId(id)) {
			return ResponseEntity.status(HttpStatus.BAD_REQUEST)
					.body(APIResponseBuilder.error(HttpStatus.BAD_REQUEST.value(), "Valid classroom ID is required"));
		}

		Optional<ClassroomListDto> found = findById(id.trim());
		if (found.isEmpty()) {
			return ResponseEntity.status(HttpStatus.NOT_FOUND)
					.body(APIResponseBuilder.error(
							HttpStatus.NOT_FOUND.value(),
							"Classroom with id '" + id.trim() + "' not found"));
		}

		return ResponseEntity.ok(found.get());
	}

	@PostMapping("/")
	public ResponseEntity<?> create(@RequestBody(required = false) ClassroomListDto request) {
		if (request == null) {
			APIResponse<Void> error = APIResponseBuilder.error(
					HttpStatus.BAD_REQUEST.value(),
					"Request body is required");
			return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(error);
		}

		Map<String, String> fieldErrors = validateRequest(request);
		if (!fieldErrors.isEmpty()) {
			APIResponse<Void> error = APIResponseBuilder.validationError(
					HttpStatus.BAD_REQUEST.value(),
					"Validation failed",
					fieldErrors);
			return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(error);
		}

		String normalizedCode = request.getClassCode().trim();
		boolean duplicateCode = rooms.stream()
				.anyMatch(room -> room.getClassCode().equalsIgnoreCase(normalizedCode));
		if (duplicateCode) {
			APIResponse<Void> error = APIResponseBuilder.error(
					HttpStatus.CONFLICT.value(),
					"Class code '" + normalizedCode + "' already exists");
			return ResponseEntity.status(HttpStatus.CONFLICT).body(error);
		}

		LocalDate today = LocalDate.now();
		ClassroomListDto created = new ClassroomListDto(
				UUID.randomUUID().toString(),
				request.getClassName().trim(),
				normalizedCode,
				request.getInstructor().trim(),
				request.getSection().trim(),
				request.getSubject().trim(),
				today,
				today,
				request.getIsRole().trim().toLowerCase()
		);

		rooms.add(created);
		return ResponseEntity.status(HttpStatus.CREATED).body(created);
	}

	@PutMapping("/{id}")
	public ResponseEntity<?> update(
			@PathVariable("id") String id,
			@RequestBody(required = false) ClassroomListDto request) {
		if (isInvalidId(id)) {
			return ResponseEntity.status(HttpStatus.BAD_REQUEST)
					.body(APIResponseBuilder.error(HttpStatus.BAD_REQUEST.value(), "Valid classroom ID is required"));
		}

		String trimmedId = id.trim();
		Optional<ClassroomListDto> existingOpt = findById(trimmedId);
		if (existingOpt.isEmpty()) {
			return ResponseEntity.status(HttpStatus.NOT_FOUND)
					.body(APIResponseBuilder.error(
							HttpStatus.NOT_FOUND.value(),
							"Classroom with id '" + trimmedId + "' not found"));
		}

		if (request == null) {
			return ResponseEntity.status(HttpStatus.BAD_REQUEST)
					.body(APIResponseBuilder.error(HttpStatus.BAD_REQUEST.value(), "Request body is required"));
		}

		Map<String, String> fieldErrors = validateRequest(request);
		if (!fieldErrors.isEmpty()) {
			return ResponseEntity.status(HttpStatus.BAD_REQUEST)
					.body(APIResponseBuilder.validationError(
							HttpStatus.BAD_REQUEST.value(),
							"Validation failed",
							fieldErrors));
		}

		String normalizedCode = request.getClassCode().trim();
		boolean duplicateCode = rooms.stream()
				.anyMatch(room -> !room.getId().equals(trimmedId)
						&& room.getClassCode().equalsIgnoreCase(normalizedCode));
		if (duplicateCode) {
			return ResponseEntity.status(HttpStatus.CONFLICT)
					.body(APIResponseBuilder.error(
							HttpStatus.CONFLICT.value(),
							"Class code '" + normalizedCode + "' already exists"));
		}

		ClassroomListDto existing = existingOpt.get();
		existing.setClassName(request.getClassName().trim());
		existing.setClassCode(normalizedCode);
		existing.setInstructor(request.getInstructor().trim());
		existing.setSection(request.getSection().trim());
		existing.setSubject(request.getSubject().trim());
		existing.setIsRole(request.getIsRole().trim().toLowerCase());
		existing.setUpdatedAt(LocalDate.now());

		return ResponseEntity.ok(existing);
	}

	@DeleteMapping("/{id}")
	public ResponseEntity<?> delete(@PathVariable("id") String id) {
		if (isInvalidId(id)) {
			return ResponseEntity.status(HttpStatus.BAD_REQUEST)
					.body(APIResponseBuilder.error(HttpStatus.BAD_REQUEST.value(), "Valid classroom ID is required"));
		}

		String trimmedId = id.trim();
		boolean removed = rooms.removeIf(room -> room.getId().equals(trimmedId));
		if (!removed) {
			return ResponseEntity.status(HttpStatus.NOT_FOUND)
					.body(APIResponseBuilder.error(
							HttpStatus.NOT_FOUND.value(),
							"Classroom with id '" + trimmedId + "' not found"));
		}

		return ResponseEntity.noContent().build();
	}

	private Optional<ClassroomListDto> findById(String id) {
		return rooms.stream()
				.filter(room -> room.getId().equals(id))
				.findFirst();
	}

	private boolean isInvalidId(String id) {
		return isBlank(id)
				|| id.trim().equalsIgnoreCase("undefined")
				|| id.trim().equalsIgnoreCase("null");
	}

	private Map<String, String> validateRequest(ClassroomListDto request) {
		Map<String, String> errors = new HashMap<>();

		if (isBlank(request.getClassName())) {
			errors.put("className", "Class name is required");
		}
		if (isBlank(request.getClassCode())) {
			errors.put("classCode", "Class code is required");
		}
		if (isBlank(request.getInstructor())) {
			errors.put("instructor", "Instructor is required");
		}
		if (isBlank(request.getSection())) {
			errors.put("section", "Section is required");
		}
		if (isBlank(request.getSubject())) {
			errors.put("subject", "Subject is required");
		}

		if (isBlank(request.getIsRole())) {
			errors.put("isRole", "Role is required (teacher or student)");
		} else {
			String role = request.getIsRole().trim().toLowerCase();
			if (!role.equals("teacher") && !role.equals("student")) {
				errors.put("isRole", "Role must be 'teacher' or 'student'");
			}
		}

		return errors;
	}

	private boolean isBlank(String value) {
		return value == null || value.trim().isEmpty();
	}
}
