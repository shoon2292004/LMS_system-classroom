package com.springboot.response;

import java.time.LocalDateTime;
import java.util.Map;

public class APIResponseBuilder {
	
	public static <T> APIResponse<T> success(
			   int statusCode,
			   String message,
			   T data){

			  return new APIResponse<T>
			  (true, statusCode,LocalDateTime.now(),message,data,null);
			 }
	
	
	public static <T> APIResponse<T> error(
			   int statusCode,
			   String message) {
			  return new APIResponse<T>
			  (false, statusCode,LocalDateTime.now(),message,null,null);
			 }
	
	 public static <T> APIResponse<T> validationError(
			   int statusCode,
			   String message,
			   Map<String, String> error) {
			 return new APIResponse<T>
			 (false, statusCode,LocalDateTime.now(),message,null,error);
			 }
}
