package com.final_backend.final_backend.dtos;

import com.final_backend.final_backend.entities.Company;
import com.final_backend.final_backend.entities.User;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.time.LocalDateTime;

@NoArgsConstructor
@Getter
@Setter
public class AnnouncementResponseDto {
    private LocalDateTime date;
    private String title;
    private String message;
    private CompanyResponseDto company;
    private UserResponseDto author;
}
