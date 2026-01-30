scp -o StrictHostKeyChecking=no -r latestBuildCI.zip ${user}@${ipStagingDom}:${pathStagingDom} << EOF
echo '------------------------Zip Uploaded Successfully!------------------'
EOF