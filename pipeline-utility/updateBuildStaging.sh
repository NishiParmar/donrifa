ssh -o StrictHostKeyChecking=no ${user}@${ipStagingDom} << EOF
echo "1. pull code from bitbucket......"
sudo su
cd ${pathStagingDom}

git pull

echo "2. Installing Dependency......"
npm install

echo "3. updating build......."
unzip -o latestBuildCI.zip
sudo pm2 restart staging-dom-frontend
rm -rf latestBuildCI.zip
echo '------------------------Done!------------------'
EOF