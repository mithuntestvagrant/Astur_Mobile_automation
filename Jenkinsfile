pipeline {

```
agent any

parameters {
    string(
        name: 'TEST_FILE',
        defaultValue: 'specs/asturapp.test.ts',
        description: 'Astur test file'
    )
}

environment {
    ANDROID_HOME = "/Users/mithunkumarmishra/Library/Android/sdk"
    PATH = "/opt/homebrew/bin:${ANDROID_HOME}/platform-tools:${ANDROID_HOME}/emulator:${env.PATH}"
}

stages {

    stage('Install') {
        steps {
            sh 'npm ci'
        }
    }

    stage('Start Emulator') {
        steps {
            sh '''
                nohup emulator -avd Pixel_4 -no-audio -no-snapshot > emulator.log 2>&1 &

                adb wait-for-device

                while [ "$(adb shell getprop sys.boot_completed | tr -d '\\r')" != "1" ]; do
                    sleep 5
                done

                sleep 15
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
```

}
