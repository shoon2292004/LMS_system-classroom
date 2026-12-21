package com.springboot.repository;

import java.util.List;
import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import com.springboot.entity.StudentEntity;

@Repository
public interface StudentRepository extends JpaRepository<StudentEntity, Integer>{

	public Optional<StudentEntity>  findByName(String name);
	
	@Query("""
			select s
			from StudentEntity s
			where s.name = :name
			""")	
	public Optional<StudentEntity> searchName(@Param("name") String name);
	
	
	@Modifying
	@Transactional
	@Query("""
			update StudentEntity s set s.name =:name  
			where s.id =:id
			""")
	public int updateStudent(@Param("name") String name
			,@Param("id")Integer id);
	
	@Query("""
			select new com.springboot.dto.StudentDto
			(s.name) from StudentEntity s
			""")
	public List<String> getAllNames();
}
