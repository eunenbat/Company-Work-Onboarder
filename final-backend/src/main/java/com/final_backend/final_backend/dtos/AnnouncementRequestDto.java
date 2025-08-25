package com.final_backend.final_backend.dtos;

import com.final_backend.final_backend.entities.Company;
import com.final_backend.final_backend.entities.User;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;


@NoArgsConstructor
@AllArgsConstructor
@Getter
@Setter
public class AnnouncementRequestDto {
    private String title;
    private String message;
    private User author;
    private Company company;
}
