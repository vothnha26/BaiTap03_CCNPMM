# Authentication Sequence Diagram

## 1. Register Flow
```mermaid
sequenceDiagram
    participant User
    participant AuthController
    participant AuthService
    participant UserRepository
    participant Database

    User->>AuthController: POST /register (name, email, password)
    AuthController->>AuthService: register(name, email, password)
    AuthService->>UserRepository: findByEmail(email)
    UserRepository->>Database: Query User by Email
    Database-->>UserRepository: User result
    alt User exists
        UserRepository-->>AuthService: User object
        AuthService-->>AuthController: Throw Error (User exists)
        AuthController-->>User: 400 Bad Request (Email already in use)
    else User does not exist
        UserRepository-->>AuthService: null
        AuthService->>AuthService: Hash Password (bcrypt)
        AuthService->>UserRepository: create(userData)
        UserRepository->>Database: Insert new User
        Database-->>UserRepository: Created User
        UserRepository-->>AuthService: Created User object
        AuthService-->>AuthController: Created User object
        AuthController-->>User: 201 Created
    end
```

## 2. Login Flow
```mermaid
sequenceDiagram
    participant User
    participant AuthController
    participant AuthService
    participant UserRepository
    participant Database
    participant JWTProvider

    User->>AuthController: POST /login (email, password)
    AuthController->>AuthService: login(email, password)
    AuthService->>UserRepository: findByEmail(email)
    UserRepository->>Database: Query User by Email
    Database-->>UserRepository: User result
    alt User not found
        UserRepository-->>AuthService: null
        AuthService-->>AuthController: Throw Error (Invalid credentials)
        AuthController-->>User: 401 Unauthorized
    else User found
        UserRepository-->>AuthService: User object
        AuthService->>AuthService: Compare Password (bcrypt)
        alt Password mismatch
            AuthService-->>AuthController: Throw Error (Invalid credentials)
            AuthController-->>User: 401 Unauthorized
        else Password matches
            AuthService->>JWTProvider: generateToken(payload)
            JWTProvider-->>AuthService: access_token
            AuthService-->>AuthController: {access_token, user_info}
            AuthController-->>User: 200 OK
        end
    end
```

## 3. Forgot Password Flow
```mermaid
sequenceDiagram
    participant User
    participant AuthController
    participant AuthService
    participant UserRepository
    participant MailService
    participant Database

    User->>AuthController: POST /forgot-password (email)
    AuthController->>AuthService: requestPasswordReset(email)
    AuthService->>UserRepository: findByEmail(email)
    UserRepository->>Database: Query User by Email
    Database-->>UserRepository: User result
    alt User not found
        UserRepository-->>AuthService: null
        AuthService-->>AuthController: Return success (security reason)
        AuthController-->>User: 200 OK (Check your email)
    else User found
        UserRepository-->>AuthService: User object
        AuthService->>AuthService: Generate Reset Token
        AuthService->>UserRepository: saveResetToken(userId, token, expiry)
        UserRepository->>Database: Update User reset token
        Database-->>UserRepository: Success
        AuthService->>MailService: sendResetLink(email, token)
        MailService-->>AuthService: Sent
        AuthService-->>AuthController: Success
        AuthController-->>User: 200 OK (Check your email)
    end
```
