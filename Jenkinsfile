
pipeline {
    agent any

    options {
        timestamps()
        timeout(time: 30, unit: 'MINUTES')
        disableConcurrentBuilds()
        skipDefaultCheckout(true)
    }

    environment {
        CI = 'true'
        ENVIRONMENT = 'QA'
        BASE_URL = 'https://opensource-demo.orangehrmlive.com'
        API_BASE_URL = 'https://opensource-demo.orangehrmlive.com'
    }

    stages {

        stage('Checkout') {
            steps {
                echo 'Checking out latest source code from GitHub'
                checkout scm
            }
        }

        stage('Install Dependencies') {
            steps {
                echo 'Installing npm dependencies'
                bat 'npm ci'
            }
        }

        stage('Install Playwright Browser') {
            steps {
                echo 'Installing Chromium browser'
                bat 'npx playwright install chromium'
            }
        }

        stage('TypeScript Check') {
            steps {
                echo 'Checking TypeScript compilation'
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
            echo 'Archiving Playwright test reports'

            archiveArtifacts(
                artifacts: 'playwright-report/**, test-results/**',
                allowEmptyArchive: true
            )
        }

        success {
            echo 'Automation pipeline completed successfully!'
        }

        failure {
            echo 'Automation pipeline failed. Check the logs and Playwright report.'
        }
    }
}
