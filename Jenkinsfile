
// pipeline {
//     agent any

//     stages {
//         stage('Checkout') {
//             steps {
//                 echo 'Getting latest ExpiryTracker code...'
//                 checkout scm
//             }
//         }

//         stage('Build Docker Images') {
//             steps {
//                 echo 'Building frontend and backend images...'
//                 sh 'docker-compose build'
//             }
//         }

//         stage('Deploy') {
//             steps {
//                 echo 'Deploying ExpiryTracker...'
//                 sh 'docker-compose up -d'
//             }
//         }

//         stage('Verify') {
//             steps {
//                 echo 'Checking running containers...'
//                 sh 'docker compose ps'
//             }
//         }
//     }
// }



pipeline {
    agent any

    environment {
        COMPOSE_PROJECT_NAME = 'expirytrack'
    }

    stages {
        stage('Checkout') {
            steps {
                checkout scm
            }
        }

        stage('Build Docker Images') {
            steps {
                sh 'docker-compose build'
            }
        }

        stage('Deploy') {
            steps {
                withCredentials([file(credentialsId: 'expirytrack-env', variable: 'ENV_FILE')]) {
                    sh '''
                        set -e
                        cp "$ENV_FILE" backend/.env
                        trap 'rm -f backend/.env' EXIT

                        docker-compose up -d
                        docker-compose ps
                    '''
                }
            }
        }
    }
}
