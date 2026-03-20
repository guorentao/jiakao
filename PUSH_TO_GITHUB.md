# 📤 推送代码到 GitHub

## 方式一：在浏览器上传（最简单！）

1. **打开上传页面：**
   ```
   https://github.com/guorentao/jiakao/upload/main
   ```

2. **拖拽文件：**
   - 打开文件管理器：`/home/admin/openclaw/workspace/driving-school/`
   - 全选所有文件（Ctrl+A）
   - 拖到浏览器的上传区域

3. **填写提交信息：**
   ```
   Initial commit: 万通驾考全栈部署
   ```

4. **点击 "Commit changes"**

---

## 方式二：命令行推送

### 1. 创建 GitHub Personal Access Token

1. 打开：https://github.com/settings/tokens
2. 点击 **"Generate new token (classic)"**
3. 填写 Note：`Cloud Server`
4. 勾选权限：✅ `repo` (Full control of private repositories)
5. 点击 **"Generate token"**
6. **复制 Token**（类似 `ghp_xxxxxxxxxxxxxxxxxxxx`）

### 2. 配置 Git 认证

```bash
# 设置 Git 记住密码
git config --global credential.helper store
```

### 3. 推送代码

```bash
cd /home/admin/openclaw/workspace/driving-school
git push -u origin main
```

会提示输入用户名和密码：
- Username: `guorentao`
- Password: 粘贴刚才复制的 Token（不会显示字符）

---

## 方式三：用 SSH（如果你配置了 SSH key）

```bash
cd /home/admin/openclaw/workspace/driving-school
git remote set-url origin git@github.com:guorentao/jiakao.git
git push -u origin main
```
