FROM eclipse-temurin:17-jdk-alpine

WORKDIR /app

# Copy Maven files
COPY pom.xml .
COPY src ./src

# Install Maven
RUN apk add --no-cache maven

# Build the application
RUN mvn clean package -DskipTests

# Create a non-root user
RUN addgroup -g 1001 -S javauser && adduser -S -D -H -u 1001 -h /app -s /sbin/nologin -G javauser -g javauser javauser

# Change ownership of the app directory
RUN chown -R javauser:javauser /app

# Switch to non-root user
USER javauser

# Expose port
EXPOSE 8080

# Run the application
CMD ["java", "-jar", "target/dashboard-backend-0.0.1-SNAPSHOT.jar"] 