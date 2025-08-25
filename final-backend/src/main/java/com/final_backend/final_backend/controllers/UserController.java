import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.final_backend.final_backend.dtos.UserResponseDto;
import com.final_backend.final_backend.services.UserService;

import lombok.RequiredArgsConstructor;

@RestController
@RequiredArgsConstructor
@RequestMapping("/user")
public class UserController {

  private final UserService userService;


  @GetMapping("/@{username}")
  public UserResponseDto getUserByUsername(@PathVariable String username) {
      return null;
    // return userService.getUserByUsername(username);
  }

//   @GetMapping("/@{username}/companies")
//   public List<CompanyResponseDto> getCompanies(@PathVariable String username) {
//     return userService.getCompanies(username);
//   }

//   create new user associated with current user's company
// 
//   @PostMapping
//   public UserResponseDto createUser(@RequestBody CreateUserRequestDto createUserRequestDto) {
//     return userService.createUser(createUserRequestDto);
//   }
}