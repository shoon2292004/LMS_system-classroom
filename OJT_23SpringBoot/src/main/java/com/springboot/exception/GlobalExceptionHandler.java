package com.springboot.exception;

import java.util.HashMap;
import java.util.Map;

import org.springframework.dao.DataIntegrityViolationException;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.http.converter.HttpMessageNotReadableException;
import org.springframework.security.core.AuthenticationException;
import org.springframework.web.HttpRequestMethodNotSupportedException;
import org.springframework.web.bind.MethodArgumentNotValidException;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.RestControllerAdvice;
import org.springframework.web.servlet.resource.NoResourceFoundException;

import com.springboot.response.APIResponse;
import com.springboot.response.APIResponseBuilder;

import lombok.extern.slf4j.Slf4j;

@Slf4j
@RestControllerAdvice
public class GlobalExceptionHandler {

	@ExceptionHandler(StudentNotFoundException.class)
	public ResponseEntity<APIResponse<Void>> handlerNotFoundError(StudentNotFoundException ex) {
		APIResponse<Void> response = APIResponseBuilder.error(
				HttpStatus.NOT_FOUND.value(),
				"Student Not Found");

		return ResponseEntity.status(HttpStatus.NOT_FOUND).body(response);
	}

	@ExceptionHandler(NoResourceFoundException.class)
	public ResponseEntity<APIResponse<Void>> handleRescourceNotFoundError(NoResourceFoundException ex) {
		APIResponse<Void> response = APIResponseBuilder.error(
				HttpStatus.NOT_FOUND.value(),
				"Requested Resource Not Found");

		return ResponseEntity.status(HttpStatus.NOT_FOUND).body(response);
	}

	@ExceptionHandler(HttpRequestMethodNotSupportedException.class)
	public ResponseEntity<APIResponse<Void>> handleMethodNotSupported(HttpRequestMethodNotSupportedException ex) {
		APIResponse<Void> response = APIResponseBuilder.error(
				HttpStatus.METHOD_NOT_ALLOWED.value(),
				ex.getMessage());

		return ResponseEntity.status(HttpStatus.METHOD_NOT_ALLOWED).body(response);
	}

	@ExceptionHandler(HttpMessageNotReadableException.class)
	public ResponseEntity<APIResponse<Void>> handleMalformedJson(HttpMessageNotReadableException ex) {
		APIResponse<Void> response = APIResponseBuilder.error(
				HttpStatus.BAD_REQUEST.value(),
				"Invalid or malformed JSON request body");

		return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(response);
	}

	@ExceptionHandler(MethodArgumentNotValidException.class)
	public ResponseEntity<APIResponse<Void>> handleValidationErrors(MethodArgumentNotValidException ex) {
		Map<String, String> fieldErrors = new HashMap<>();
		ex.getBindingResult().getFieldErrors()
				.forEach(err -> fieldErrors.put(err.getField(), err.getDefaultMessage()));

		APIResponse<Void> response = APIResponseBuilder.validationError(
				HttpStatus.BAD_REQUEST.value(),
				"Validation failed",
				fieldErrors);

		return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(response);
	}

	@ExceptionHandler(IllegalArgumentException.class)
	public ResponseEntity<APIResponse<Void>> handleIllegalArgument(IllegalArgumentException ex) {
		APIResponse<Void> response = APIResponseBuilder.error(
				HttpStatus.BAD_REQUEST.value(),
				ex.getMessage());

		return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(response);
	}

	@ExceptionHandler(AuthenticationException.class)
	public ResponseEntity<APIResponse<Void>> handleAuthenticationException(AuthenticationException ex) {
		APIResponse<Void> response = APIResponseBuilder.error(
				HttpStatus.UNAUTHORIZED.value(),
				"Invalid username or password");

		return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body(response);
	}

	@ExceptionHandler(DataIntegrityViolationException.class)
	public ResponseEntity<APIResponse<Void>> handleDataIntegrityViolation(DataIntegrityViolationException ex) {
		APIResponse<Void> response = APIResponseBuilder.error(
				HttpStatus.CONFLICT.value(),
				"Duplicate or conflicting data violates database constraints");

		return ResponseEntity.status(HttpStatus.CONFLICT).body(response);
	}

	@ExceptionHandler(Exception.class)
	public ResponseEntity<APIResponse<Void>> handlerError(Exception ex) {
		log.error("Unhandled exception", ex);

		APIResponse<Void> response = APIResponseBuilder.error(
				HttpStatus.INTERNAL_SERVER_ERROR.value(),
				"Unexpected Error occurs!");

		return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(response);
	}
}
