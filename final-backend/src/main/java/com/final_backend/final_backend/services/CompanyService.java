package com.final_backend.final_backend.services;
import com.final_backend.final_backend.dtos.CompanyResponseDto;
import java.util.List;

public interface CompanyService {
    List<CompanyResponseDto> getCompaniesByUser(Long userId);
}
