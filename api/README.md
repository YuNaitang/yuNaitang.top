# Python API 预留说明

当前站点为 Astro 静态站点。如需添加动态功能（如聊天室、留言等），可在此目录下使用 Python 框架（推荐 FastAPI）搭建后端服务。

## 路由规划建议

| 路径 | 功能 | 说明 |
|---|---|---|
| `/api/chat` | 聊天室 | WebSocket 实时聊天 |
| `/api/comments` | 留言板 | 访客留言 CRUD |

## 接入方式

### Nginx 反代（同一域名）
```nginx
location /api/ {
    proxy_pass http://127.0.0.1:8000;
    proxy_set_header Host $host;
    proxy_set_header X-Real-IP $remote_addr;
    proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
    proxy_set_header X-Forwarded-Proto $scheme;
}
```

### Cloudflare Pages + Functions
见 CF Pages Functions 文档，可用 `/functions/api/[[path]].ts` 接管路由。

## CORS 配置
若 API 部署在不同域名，需设置 CORS 头：
```python
from fastapi.middleware.cors import CORSMiddleware
app.add_middleware(CORSMiddleware, allow_origins=["https://www.yunaitang.top"])
```

## 注意
- `api/` 目录在 Astro 构建时不会被编译，适合放置独立的 Python 项目
- 建议使用 `venv` 隔离依赖
- 生产环境推荐使用 Gunicorn + Uvicorn 启动
