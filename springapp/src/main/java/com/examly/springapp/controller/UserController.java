package com.examly.springapp.controller;
import java.util.List;
import java.util.Map;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import com.examly.springapp.model.UserEntity;
import com.examly.springapp.service.UserService;
import com.examly.springapp.configuration.JwtUtil; 



@RestController
public class UserController {

    @Autowired
    private UserService userService;

    // Register user
    @PostMapping("/api/auth/users")
    public ResponseEntity<UserEntity> register(@RequestBody UserEntity userEntity) {
        UserEntity savedUser = userService.insert(userEntity);
        return ResponseEntity.status(HttpStatus.CREATED).body(savedUser);
    }

    // Get all users
    @GetMapping("/api/auth/gets")
    public List<UserEntity> getAll() {
        return userService.getAll();
    }
    @PostMapping("/api/auth/login")
  public String login(@RequestParam String email,@RequestParam String password){
    UserEntity user=userService.authenticate(email,password);
    if(user!=null){
      String token=JwtUtil.generateToken(user.getEmail());
      System.out.println("Generated JWT Token: "+token);
      return "Logged in";
    }
    else{
      return "Invalid";
    }
  }

    
}
