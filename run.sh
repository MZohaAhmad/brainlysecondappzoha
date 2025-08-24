#!/bin/bash

echo "🚀 Second Brain Application Runner"
echo "=================================="

case "$1" in
  "dev")
    echo "🔧 Starting Development Environment..."
    docker-compose -f docker-compose.dev.yml up --build
    ;;
  "prod")
    echo "🚀 Starting Production Environment..."
    docker-compose up --build
    ;;
  "stop")
    echo "🛑 Stopping all containers..."
    docker-compose down
    docker-compose -f docker-compose.dev.yml down
    ;;
  "clean")
    echo "🧹 Cleaning up containers and images..."
    docker-compose down -v --rmi all
    docker-compose -f docker-compose.dev.yml down -v --rmi all
    docker system prune -f
    ;;
  *)
    echo "Usage: $0 {dev|prod|stop|clean}"
    echo ""
    echo "Commands:"
    echo "  dev   - Start development environment with hot-reload"
    echo "  prod  - Start production environment"
    echo "  stop  - Stop all running containers"
    echo "  clean - Stop and remove all containers, images, and volumes"
    echo ""
    echo "Examples:"
    echo "  $0 dev    # Start development"
    echo "  $0 prod   # Start production"
    echo "  $0 stop   # Stop everything"
    echo "  $0 clean  # Clean everything"
    exit 1
    ;;
esac
