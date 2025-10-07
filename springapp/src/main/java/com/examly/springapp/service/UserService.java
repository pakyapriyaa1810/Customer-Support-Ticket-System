package com.examly.springapp.service;

import java.util.List;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import com.examly.springapp.model.UserEntity;
import com.examly.springapp.repository.UserRepository;

@Service
public class UserService {
@Autowired
 UserRepository userRepository;

@Autowired
PasswordEncoder encoder;

    public UserEntity insert(UserEntity userEntity) {
            String raw=userEntity.getPassword();
            if(raw!=null&&!raw.isBlank())
            {
                userEntity.setPassword(encoder.encode(raw));
            }
            else{
                userEntity.setPassword(null);
            }
        
        return userRepository.save(userEntity);
        
    }

    public List<UserEntity> getAll() {
        return userRepository.findAll();
    }
     public UserEntity authenticate(String email,String password){
        return userRepository.findByEmail(email).filter(user->encoder.matches(password,user.getPassword())).orElse(null);
     }
}
