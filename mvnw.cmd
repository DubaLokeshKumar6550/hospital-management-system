@ECHO OFF
SET MAVEN_PROJECT_BASEDIR=%~dp0
IF NOT "%MAVEN_PROJECT_BASEDIR%" == "" (
  IF "%MAVEN_PROJECT_BASEDIR:~-1%" == "\" (
    SET MAVEN_PROJECT_BASEDIR=%MAVEN_PROJECT_BASEDIR:~0,-1%
  )
)
SET WRAPPER_JAR="%MAVEN_PROJECT_BASEDIR%\.mvn\wrapper\maven-wrapper.jar"

java -Dmaven.multiModuleProjectDirectory="%MAVEN_PROJECT_BASEDIR%" -classpath %WRAPPER_JAR% org.apache.maven.wrapper.MavenWrapperMain %*
