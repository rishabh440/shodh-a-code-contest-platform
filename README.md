# Shodh-a-Code Contest Platform

A full-stack web application for hosting live coding contests with real-time code execution and leaderboards. Built with Spring Boot (backend) and Next.js (frontend).

## Features

- **Live Coding Contests**: Join contests using a contest ID and username
- **Real-time Code Execution**: Submit code in Java, Python, or C++ with live feedback
- **Secure Code Judging**: Docker-based sandboxed execution environment
- **Live Leaderboards**: Real-time rankings based on solved problems and submission time
- **Multiple Programming Languages**: Support for Java, Python, and C++
- **Asynchronous Processing**: Non-blocking submission handling with status polling
- **Responsive UI**: Modern interface built with Next.js and Tailwind CSS

## Architecture

### Backend (Spring Boot)
- **REST API**: RESTful endpoints for contest management and submissions
- **Code Judge Engine**: Docker-based code execution with resource limits
- **Database**: H2 in-memory database for development
- **Async Processing**: Background job processing for code evaluation

### Frontend (Next.js)
- **Contest Join Page**: Simple form to enter contest ID and username
- **Contest Interface**: Split-pane layout with problem description and code editor
- **Monaco Editor**: Full-featured code editor with syntax highlighting
- **Real-time Updates**: Live polling for submission status and leaderboard

### Docker Integration
- **Execution Sandbox**: Custom Docker image for secure code execution
- **Resource Limits**: Time and memory constraints for submissions
- **Multi-language Support**: Runtime environments for Java, Python, and C++

## Quick Start

### Prerequisites

- Docker and Docker Compose
- Node.js 18+ (for local frontend development)
- Java 17+ (for local backend development)

### Running with Docker Compose (Recommended)

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd shodh-ai
   ```

2. **Build and start all services**
   ```bash
   docker-compose up --build
   ```

3. **Access the application**
   - Frontend: http://localhost:3000
   - Backend API: http://localhost:8080
   - H2 Console: http://localhost:8080/h2-console

4. **Join a contest**
   - Contest ID: `1`
   - Username: Any username of your choice

### Manual Setup

#### Backend Setup

1. **Navigate to backend directory**
   ```bash
   cd backend
   ```

2. **Build the judge Docker image**
   ```bash
   docker build -f Dockerfile.judge -t contest-judge:latest .
   ```

3. **Run the Spring Boot application**
   ```bash
   ./mvnw spring-boot:run
   ```

#### Frontend Setup

1. **Navigate to frontend directory**
   ```bash
   cd frontend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

## API Documentation

### Contest Endpoints

#### GET /api/contests/{contestId}
Fetches contest details including problems.

**Response:**
```json
{
  "id": 1,
  "title": "Shodh-a-Code Challenge 2024",
  "description": "Contest description",
  "startTime": "2024-01-01T10:00:00",
  "endTime": "2024-01-02T10:00:00",
  "problems": [...]
}
```

#### GET /api/contests/{contestId}/leaderboard
Returns the live leaderboard for a contest.

**Response:**
```json
[
  {
    "rank": 1,
    "username": "alice",
    "solvedProblems": 3,
    "lastSubmission": "2024-01-01T12:30:00"
  }
]
```

### Submission Endpoints

#### POST /api/submissions
Submits code for evaluation.

**Request:**
```json
{
  "contestId": 1,
  "problemId": 1,
  "username": "alice",
  "code": "public class Solution { ... }",
  "language": "JAVA"
}
```

**Response:**
```json
{
  "submissionId": 123
}
```

#### GET /api/submissions/{submissionId}
Fetches submission status and results.

**Response:**
```json
{
  "id": 123,
  "status": "ACCEPTED",
  "result": "All test cases passed",
  "executionTime": 1500,
  "language": "JAVA",
  "submittedAt": "2024-01-01T12:30:00"
}
```

## Sample Problems

The application comes pre-populated with three sample problems:

1. **Two Sum**: Find two numbers in an array that add up to a target
2. **Palindrome Number**: Check if an integer reads the same backward as forward
3. **Fibonacci Number**: Calculate the nth Fibonacci number

## Design Choices & Architecture Decisions

### Backend Architecture

**Service Layer Pattern**: Clean separation between controllers, services, and repositories for maintainability and testability.

**Async Processing**: Submissions are processed asynchronously to prevent blocking the main thread during code execution.

**Docker Integration**: Used ProcessBuilder to orchestrate Docker containers for secure code execution with resource limits.

**In-Memory Database**: H2 database for simplicity in development. Can be easily switched to PostgreSQL/MySQL in production.

### Frontend Architecture

**Component-Based Design**: React components with clear separation of concerns and reusable UI elements.

**State Management**: Used React hooks for local state management. For larger applications, would consider Redux or Zustand.

**Real-time Updates**: Implemented polling strategy for submission status and leaderboard updates (WebSockets would be ideal for production).

**Monaco Editor**: Chosen for its VS Code-like experience and excellent language support.

### Docker Strategy

**Custom Judge Image**: Built a minimal Ubuntu image with required runtimes (Java, Python, C++).

**Security**: Non-root user execution and resource limits to prevent system abuse.

**Cleanup**: Automatic cleanup of temporary files and containers after each execution.

### Key Challenges & Trade-offs

1. **Docker Orchestration**: Balancing security with functionality. Used volume mounts for code sharing while maintaining isolation.

2. **Resource Management**: Implemented time and memory limits, but more sophisticated resource monitoring could be added.

3. **Error Handling**: Comprehensive error handling for compilation errors, runtime errors, and timeout scenarios.

4. **Scalability**: Current design handles concurrent submissions but would need queue management (Redis) for high-scale deployments.

## Testing the Application

1. **Start the application** using Docker Compose
2. **Navigate to** http://localhost:3000
3. **Join contest** with ID `1` and any username
4. **Select a problem** from the dropdown
5. **Write and submit code** in any supported language
6. **Monitor status** in real-time as your code is executed
7. **Check leaderboard** to see your ranking

### Sample Solutions

**Two Sum (Java):**
```java
import java.util.*;

public class Solution {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int[] nums = new int[n];
        for (int i = 0; i < n; i++) {
            nums[i] = sc.nextInt();
        }
        int target = sc.nextInt();
        
        Map<Integer, Integer> map = new HashMap<>();
        for (int i = 0; i < n; i++) {
            int complement = target - nums[i];
            if (map.containsKey(complement)) {
                System.out.println(map.get(complement) + " " + i);
                return;
            }
            map.put(nums[i], i);
        }
    }
}
```

## Production Considerations

- Replace H2 with PostgreSQL/MySQL
- Add authentication and authorization
- Implement WebSocket for real-time updates
- Add Redis for session management and caching
- Set up proper logging and monitoring
- Add rate limiting and request validation
- Implement comprehensive test suite
- Add CI/CD pipeline

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests for new functionality
5. Submit a pull request

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

Built with ❤️ for the Shodh AI engineering assessment