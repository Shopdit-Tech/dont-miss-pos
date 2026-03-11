'use client';

import { Card, Form, Input, Select, InputNumber, Switch, Button, Typography, Space, message } from 'antd';
import { SaveOutlined } from '@ant-design/icons';

export default function GeneralSettingsPage() {
  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <Typography.Title level={3} className="!mb-0">General Settings</Typography.Title>
        <Button type="primary" icon={<SaveOutlined />} onClick={() => message.success('Settings saved')}>Save Changes</Button>
      </div>

      <div className="max-w-2xl">
        <Card title="Business Information" className="mb-4" size="small">
          <Form layout="vertical">
            <Form.Item label="Business Name"><Input defaultValue="Don't Miss This Saturday" /></Form.Item>
            <Form.Item label="Business Type"><Select defaultValue="bar" options={[
              { value: 'restaurant', label: 'Restaurant' }, { value: 'bar', label: 'Bar' },
              { value: 'cafe', label: 'Cafe' }, { value: 'popup', label: 'Pop-up Event' },
            ]} /></Form.Item>
            <Space className="w-full">
              <Form.Item label="Phone"><Input defaultValue="081-xxx-xxxx" /></Form.Item>
              <Form.Item label="Email"><Input defaultValue="hello@dmts.com" /></Form.Item>
            </Space>
            <Form.Item label="Address"><Input.TextArea rows={2} defaultValue="The Circle Ratchapruk" /></Form.Item>
          </Form>
        </Card>

        <Card title="Tax & Currency" className="mb-4" size="small">
          <Form layout="vertical">
            <Space className="w-full">
              <Form.Item label="Currency"><Select defaultValue="THB" className="w-32" options={[{ value: 'THB', label: '฿ THB' }]} /></Form.Item>
              <Form.Item label="VAT Rate (%)"><InputNumber defaultValue={7} min={0} max={100} className="w-32" /></Form.Item>
            </Space>
            <Form.Item label="Tax Inclusive Pricing"><Switch defaultChecked /> <span className="ml-2 text-xs text-gray-400">Prices shown include VAT</span></Form.Item>
            <Form.Item label="Service Charge (%)"><InputNumber defaultValue={0} min={0} max={100} className="w-32" /></Form.Item>
          </Form>
        </Card>

        <Card title="Order Settings" className="mb-4" size="small">
          <Form layout="vertical">
            <Form.Item label="Auto-accept Orders"><Switch defaultChecked /> <span className="ml-2 text-xs text-gray-400">Orders go directly to kitchen</span></Form.Item>
            <Form.Item label="Default Prep Time (min)"><InputNumber defaultValue={12} min={1} className="w-32" /></Form.Item>
            <Form.Item label="QR Ordering"><Switch defaultChecked /> <span className="ml-2 text-xs text-gray-400">Allow customers to order via QR code</span></Form.Item>
          </Form>
        </Card>

        <Card title="Receipt Settings" size="small">
          <Form layout="vertical">
            <Form.Item label="Receipt Header"><Input defaultValue="don't miss this saturday" /></Form.Item>
            <Form.Item label="Receipt Footer"><Input.TextArea rows={2} defaultValue="Thank you for joining us! 🎉\nFollow us @dontmissthissaturday" /></Form.Item>
            <Form.Item label="Show Logo on Receipt"><Switch defaultChecked /></Form.Item>
          </Form>
        </Card>
      </div>
    </div>
  );
}
