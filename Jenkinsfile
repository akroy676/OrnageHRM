
pipeline {
    agent any

    environment {
        CI = 'true'
        ENVIRONMENT = 'QA'
        BASE_URL = 'https://opensource-demo.orangehrmlive.com'
        API_BASE_URL = 'https://opensource-demo.orangehrmlive.com'
    }

    stages {
        stage('Checkout') {
            steps {
                echo 'Repository checkout completed'
            }
        }

        stage('Install Dependencies') {
            steps {
                bat 'npm ci'
            }
        }

        stage('Install Playwright Browser') {
            steps {
                bat 'npx playwright install chromium'
            }
        }

        stage('TypeScript Check') {
            steps {
                bat 'npm run typecheck'
            }
        }

        stage('Run Playwright Tests') {
            steps {
                withCredentials([
                    usernamePassword(
                        credentialsId: 'orangehrm-credentials',
                        usernameVariable: 'ORANGEHRM_USERNAME',
                        passwordVariable: 'ORANGEHRM_PASSWORD'
                    )
                ]) {
                    bat 'npm run test:all'
                }
            }
        }
    }

    post {
        always {
            archiveArtifacts artifacts: 'playwright-report/**, test-results/**',
                allowEmptyArchive: true
        }
    }
}
