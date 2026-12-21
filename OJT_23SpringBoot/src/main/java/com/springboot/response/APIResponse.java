package com.springboot.response;

import java.time.LocalDateTime;
import java.util.Map;

import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.Setter;

@AllArgsConstructor
@Getter @Setter
public class APIResponse<T>{
	private boolean success;
	private int statusCode;
	private LocalDateTime date;
	private String message;
	private T data;
	private Map<String,String> error;
}
