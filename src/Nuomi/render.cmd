@echo off
setlocal
pushd "%~dp0..\.."
if not "%~1"=="" (
  node "setup\nuomi.cjs" all "%~f1"
) else if exist "src\Nuomi\story.json" (
  node "setup\nuomi.cjs" all "src\Nuomi\story.json"
) else (
  node "setup\nuomi.cjs" all
)
set "rc=%errorlevel%"
popd
pause
exit /b %rc%
