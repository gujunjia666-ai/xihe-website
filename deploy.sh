#!/bin/bash
# 熹禾官网部署脚本

SERVER_IP="111.229.145.2"
SERVER_USER="root"
LOCAL_DIR="/Users/apple/.openclaw/workspace/xihe-website"
REMOTE_DIR="/var/www/xihe-website"

echo "🚀 开始部署熹禾官网..."

# 创建远程目录
ssh $SERVER_USER@$SERVER_IP "mkdir -p $REMOTE_DIR"

# 同步文件
rsync -avz --delete \
  --exclude '.git' \
  --exclude 'deploy.sh' \
  $LOCAL_DIR/ $SERVER_USER@$SERVER_IP:$REMOTE_DIR/

echo "✅ 文件同步完成！"
echo "🌐 访问: http://$SERVER_IP"
