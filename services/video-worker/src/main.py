#!/usr/bin/env python3
"""
Video Worker Service - placeholder for CPU/GPU intensive tasks
"""
import os
import time

def main():
    print("Video Worker Service starting...")
    print(f"Redis URL: {os.getenv('REDIS_URL', 'redis://localhost:6379')}")
    print(f"MinIO Endpoint: {os.getenv('MINIO_ENDPOINT', 'http://localhost:9000')}")
    print("\nWaiting for jobs from queue...")
    
    # Placeholder loop - replace with actual job queue consumption
    while True:
        time.sleep(5)
        print("Checking for jobs...")

if __name__ == "__main__":
    main()
