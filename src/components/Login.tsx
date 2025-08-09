import React, { useState } from 'react';
import { Form, Input, Button, Card, Typography, message, Tabs } from 'antd';
import { UserOutlined, LockOutlined, MailOutlined } from '@ant-design/icons';
import { apiService, LoginData, RegisterData, User } from '../services/api';

const { Title } = Typography;
const { TabPane } = Tabs;

interface LoginProps {
  onLogin: (user: User, token: string) => void;
}

const Login: React.FC<LoginProps> = ({ onLogin }) => {
  const [loginLoading, setLoginLoading] = useState<boolean>(false);
  const [registerLoading, setRegisterLoading] = useState<boolean>(false);

  const handleLogin = async (values: LoginData) => {
    setLoginLoading(true);
    
    try {
      const response = await apiService.login(values);
      
      if (response.success && response.data) {
        message.success('Đăng nhập thành công!');
        localStorage.setItem('token', response.data.token);
        onLogin(response.data.user, response.data.token);
      }
    } catch (error: any) {
      message.error(error.message || 'Đăng nhập thất bại!');
    } finally {
      setLoginLoading(false);
    }
  };

  const handleRegister = async (values: RegisterData) => {
    setRegisterLoading(true);
    
    try {
      const response = await apiService.register(values);
      
      if (response.success && response.data) {
        message.success('Đăng ký thành công!');
        localStorage.setItem('token', response.data.token);
        onLogin(response.data.user, response.data.token);
      }
    } catch (error: any) {
      message.error(error.message || 'Đăng ký thất bại!');
    } finally {
      setRegisterLoading(false);
    }
  };

  return (
    <div className="login-container">
      <Card style={{ width: 450, margin: '50px auto' }}>
        <Title level={2} style={{ textAlign: 'center', marginBottom: 30 }}>
          Todo Manager
        </Title>
        
        <Tabs defaultActiveKey="login" centered>
          <Tabs.TabPane tab="Đăng nhập" key="login">
            <Form
              name="login"
              onFinish={handleLogin}
              autoComplete="off"
              layout="vertical"
            >
              <Form.Item
                label="Email"
                name="email"
                rules={[
                  {
                    required: true,
                    message: 'Vui lòng nhập email!'
                  },
                  {
                    type: 'email',
                    message: 'Email không hợp lệ!'
                  }
                ]}
              >
                <Input 
                  prefix={<UserOutlined />} 
                  placeholder="Nhập email"
                  size="large"
                />
              </Form.Item>

              <Form.Item
                label="Mật khẩu"
                name="password"
                rules={[
                  {
                    required: true,
                    message: 'Vui lòng nhập mật khẩu!'
                  }
                ]}
              >
                <Input.Password 
                  prefix={<LockOutlined />} 
                  placeholder="Nhập mật khẩu"
                  size="large"
                />
              </Form.Item>

              <Form.Item>
                <Button 
                  type="primary" 
                  htmlType="submit" 
                  loading={loginLoading}
                  size="large"
                  style={{ width: '100%' }}
                >
                  Đăng nhập
                </Button>
              </Form.Item>
            </Form>
          </Tabs.TabPane>

          <Tabs.TabPane tab="Đăng ký" key="register">
            <Form
              name="register"
              onFinish={handleRegister}
              autoComplete="off"
              layout="vertical"
            >
              <Form.Item
                label="Tên đăng nhập"
                name="username"
                rules={[
                  {
                    required: true,
                    message: 'Vui lòng nhập tên đăng nhập!'
                  },
                  {
                    min: 3,
                    message: 'Tên đăng nhập phải có ít nhất 3 ký tự!'
                  }
                ]}
              >
                <Input 
                  prefix={<UserOutlined />} 
                  placeholder="Nhập tên đăng nhập"
                  size="large"
                />
              </Form.Item>

              <Form.Item
                label="Email"
                name="email"
                rules={[
                  {
                    required: true,
                    message: 'Vui lòng nhập email!'
                  },
                  {
                    type: 'email',
                    message: 'Email không hợp lệ!'
                  }
                ]}
              >
                <Input 
                  prefix={<UserOutlined />} 
                  placeholder="Nhập email"
                  size="large"
                />
              </Form.Item>

              <Form.Item
                label="Họ tên"
                name="fullName"
                rules={[
                  {
                    required: true,
                    message: 'Vui lòng nhập họ tên!'
                  }
                ]}
              >
                <Input 
                  prefix={<UserOutlined />} 
                  placeholder="Nhập họ tên"
                  size="large"
                />
              </Form.Item>

              <Form.Item
                label="Mật khẩu"
                name="password"
                rules={[
                  {
                    required: true,
                    message: 'Vui lòng nhập mật khẩu!'
                  },
                  {
                    min: 6,
                    message: 'Mật khẩu phải có ít nhất 6 ký tự!'
                  }
                ]}
              >
                <Input.Password 
                  prefix={<LockOutlined />} 
                  placeholder="Nhập mật khẩu"
                  size="large"
                />
              </Form.Item>

              <Form.Item>
                <Button 
                  type="primary" 
                  htmlType="submit" 
                  loading={registerLoading}
                  size="large"
                  style={{ width: '100%' }}
                >
                  Đăng ký
                </Button>
              </Form.Item>
            </Form>
          </Tabs.TabPane>
        </Tabs>
      </Card>
    </div>
  );
};

export default Login;
