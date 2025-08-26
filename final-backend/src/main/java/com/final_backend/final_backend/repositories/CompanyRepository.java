package com.final_backend.final_backend.repositories;

import com.final_backend.final_backend.dtos.CompanyResponseDto;
import com.final_backend.final_backend.entities.Company;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface CompanyRepository extends JpaRepository<Company, Long> {
    List<Company> findAll();

    List<Company> findByUsers_Id(Long userId);


//    List<CompanyResponseDto> findAllCompanyByUserId(Long userId);

    //    Company findByName(String name);
    // Company findById(Long companyId);
}