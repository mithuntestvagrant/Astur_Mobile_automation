pipeline {


agent any

parameters {
    string(
        name: 'TEST_FILE',
        defaultValue: 'specs/asturapp.test.ts',
        description: 'Enter the Astur test spec file to run'
    )
}

environment {
    ANDROID_HOME = "/Users/mithunkumarmishra/Library/Android/sdk"
    ANDROID_SDK_ROOT = "/Users/mithunkumarmishra/Library/Android/sdk"
    PATH = "/opt/homebrew/bin:${ANDROID_HOME}/platform-tools:${ANDROID_HOME}/emulator:${env.PATH}"
}

stages {

    stage('Checkout') {
        steps {
            checkout scm
        }
    }

    stage('Check Environment') {
        steps {
            sh '''
                node -v
                npm -v
                adb version
                emulator -version
            '''
        }
    }

    stage('Install Dependencies') {
        steps {
            sh 'npm ci'
        }
    }

    stage('Start Emulator') {
        steps {
            sh '''
                emulator -list-avds

                nohup emulator -avd Pixel_4 -no-window -no-audio -no-snapshot > emulator.log 2>&1 &

                adb wait-for-device

                while [ "$(adb shell getprop sys.boot_completed | tr -d '\\r')" != "1" ]; do
                    sleep 5
                done

                adb devices
            '''
        }
    }

    stage('Run Astur Test') {
        steps {
            sh "npx astur-mobile test ${params.TEST_FILE}"
        }
    }
}

post {
    always {
        sh 'adb emu kill || true'
    }
}


}
