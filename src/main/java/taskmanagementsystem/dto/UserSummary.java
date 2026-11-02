package taskmanagementsystem.dto;

import taskmanagementsystem.model.User;

public record UserSummary(Long id, String username, String email, String role) {
    public static UserSummary from(User user) {
        return new UserSummary(user.getId(), user.getUsername(), user.getEmail(), user.getRole());
    }
}
