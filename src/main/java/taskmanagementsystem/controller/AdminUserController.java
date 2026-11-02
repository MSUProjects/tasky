package taskmanagementsystem.controller;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import taskmanagementsystem.dto.UserSummary;
import taskmanagementsystem.exception.ApiException;
import taskmanagementsystem.exception.ResourceNotFoundException;
import taskmanagementsystem.model.User;
import taskmanagementsystem.repository.UserRepository;

import java.util.List;

@RestController
@RequestMapping("/api/admin/users")
public class AdminUserController {
    private final UserRepository userRepository;

    public AdminUserController(UserRepository userRepository) {
        this.userRepository = userRepository;
    }

    @GetMapping
    public List<UserSummary> getUsers() {
        return userRepository.findAll().stream().map(UserSummary::from).toList();
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteUser(@PathVariable Long id, Authentication authentication) {
        User user = userRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("User not found, Id: " + id));
        User currentAdmin = userRepository.findByUsernameOrEmail(authentication.getName(), authentication.getName())
                .orElseThrow(() -> new ResourceNotFoundException("Authenticated user not found"));
        if (user.getId().equals(currentAdmin.getId())) {
            throw new ApiException(HttpStatus.BAD_REQUEST, "You cannot delete your own administrator account.");
        }
        userRepository.delete(user);
        return ResponseEntity.noContent().build();
    }
}
