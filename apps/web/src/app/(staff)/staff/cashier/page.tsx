'use client';

import { useState } from 'react';
import { Card, Row, Col, Typography, Button, Tag, Table, Modal, InputNumber, Radio, Space, Divider, Input, Statistic, message } from 'antd';
import { DollarOutlined, QrcodeOutlined, CreditCardOutlined, PrinterOutlined, SplitCellsOutlined, DeleteOutlined, CheckCircleOutlined } from '@ant-design/icons';
import { formatCurrency } from '@/lib/utils/currency';
import { OrderStatus } from '@/types/order';

const mockBills = [
  { id: '1', orderNumber: 'ORD-001', table: 'T3', items: [
    { name: "DMTC M (8 pcs)", qty: 2, price: 189, total: 378 },
    { name: "Singha Beer 490ml", qty: 3, price: 90, total: 270 },
    { name: "Pop Chicken", qty: 1, price: 109, total: 109 },
  ], subtotal: 757, discount: 0, tax: 0, total: 757, status: 'SERVED' as OrderStatus, time: '45 min', pax: 3 },
  { id: '2', orderNumber: 'ORD-002', table: 'T7', items: [
    { name: "Regency 700ml", qty: 1, price: 1490, total: 1490 },
    { name: "Soda 325ml", qty: 4, price: 35, total: 140 },
    { name: "Ice Bucket", qty: 1, price: 50, total: 50 },
  ], subtotal: 1680, discount: 0, tax: 0, total: 1680, status: 'SERVED' as OrderStatus, time: '1h 20min', pax: 4 },
  { id: '3', orderNumber: 'ORD-003', table: 'T1', items: [
    { name: "Snowy Weizen 490ml", qty: 2, price: 110, total: 220 },
    { name: "Sweet Potato Fries", qty: 1, price: 149, total: 149 },
  ], subtotal: 369, discount: 0, tax: 0, total: 369, status: 'READY' as OrderStatus, time: '15 min', pax: 2 },
];

export default function CashierPage() {
  const [selectedBill, setSelectedBill] = useState(mockBills[0]);
  const [paymentModal, setPaymentModal] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState<string>('cash');
  const [cashReceived, setCashReceived] = useState<number>(0);
  const [splitModal, setSplitModal] = useState(false);
  const [splitCount, setSplitCount] = useState(2);

  const shiftRevenue = 28450;
  const shiftOrders = 47;

  const handlePayment = () => {
    message.success(`Payment processed: ${formatCurrency(selectedBill.total)} via ${paymentMethod}`);
    setPaymentModal(false);
  };

  const change = cashReceived - selectedBill.total;

  return (
    <div className="h-[calc(100vh-120px)] overflow-hidden">
      <Row gutter={12} className="h-full">
        {/* Left: Bill List */}
        <Col xs={24} md={8} className="h-full overflow-y-auto pb-4">
          <div className="flex items-center justify-between mb-3">
            <Typography.Title level={5} className="!mb-0">Open Bills</Typography.Title>
            <Tag color="blue">{mockBills.length}</Tag>
          </div>
          <div className="space-y-2">
            {mockBills.map((bill) => (
              <Card
                key={bill.id}
                size="small"
                className={`cursor-pointer transition-all ${selectedBill.id === bill.id ? 'border-blue-500 border-2 bg-blue-50' : 'hover:shadow-sm'}`}
                onClick={() => setSelectedBill(bill)}
              >
                <div className="flex justify-between items-center">
                  <div>
                    <Typography.Text strong>{bill.orderNumber}</Typography.Text>
                    <Tag className="ml-2">{bill.table}</Tag>
                    <span className="text-xs text-gray-400 ml-1">{bill.pax} pax</span>
                  </div>
                  <Typography.Text strong className="text-lg">{formatCurrency(bill.total)}</Typography.Text>
                </div>
                <div className="text-xs text-gray-400 mt-1">{bill.items.length} items • {bill.time}</div>
              </Card>
            ))}
          </div>

          <Card size="small" className="mt-4 bg-gray-50">
            <Statistic title="Shift Revenue" value={shiftRevenue} suffix="฿" valueStyle={{ color: '#52C41A' }} />
            <div className="text-xs text-gray-400 mt-1">{shiftOrders} orders today</div>
          </Card>
        </Col>

        {/* Right: Bill Detail */}
        <Col xs={24} md={16} className="h-full overflow-y-auto pb-4">
          <Card title={
            <div className="flex justify-between items-center">
              <span>{selectedBill.orderNumber} — {selectedBill.table}</span>
              <Tag color="purple">{selectedBill.status}</Tag>
            </div>
          } className="h-full">
            <Table
              dataSource={selectedBill.items.map((item, idx) => ({ ...item, key: idx }))}
              columns={[
                { title: 'Item', dataIndex: 'name', key: 'name' },
                { title: 'Qty', dataIndex: 'qty', key: 'qty', width: 60, align: 'center' as const },
                { title: 'Price', dataIndex: 'price', key: 'price', width: 100, render: (v: number) => formatCurrency(v) },
                { title: 'Total', dataIndex: 'total', key: 'total', width: 100, render: (v: number) => <Typography.Text strong>{formatCurrency(v)}</Typography.Text> },
              ]}
              pagination={false}
              size="small"
              footer={() => (
                <div className="space-y-1">
                  <div className="flex justify-between"><span>Subtotal</span><span>{formatCurrency(selectedBill.subtotal)}</span></div>
                  <div className="flex justify-between text-gray-400"><span>Discount</span><span>-{formatCurrency(selectedBill.discount)}</span></div>
                  <Divider className="!my-2" />
                  <div className="flex justify-between text-xl font-bold">
                    <span>TOTAL</span><span className="text-brand-primary">{formatCurrency(selectedBill.total)}</span>
                  </div>
                </div>
              )}
            />

            <div className="grid grid-cols-2 md:grid-cols-4 gap-2 mt-4">
              <Button block size="large" type="primary" icon={<DollarOutlined />} onClick={() => { setPaymentMethod('cash'); setPaymentModal(true); }}>
                Cash
              </Button>
              <Button block size="large" icon={<QrcodeOutlined />} className="bg-green-500 text-white border-green-500 hover:bg-green-600" onClick={() => { setPaymentMethod('promptpay'); setPaymentModal(true); }}>
                PromptPay
              </Button>
              <Button block size="large" icon={<CreditCardOutlined />} onClick={() => { setPaymentMethod('credit_card'); setPaymentModal(true); }}>
                Card
              </Button>
              <Button block size="large" icon={<SplitCellsOutlined />} onClick={() => setSplitModal(true)}>
                Split Bill
              </Button>
            </div>

            <div className="flex gap-2 mt-3">
              <Button icon={<PrinterOutlined />} block>Print Receipt</Button>
              <Button icon={<DeleteOutlined />} danger block>Void Order</Button>
            </div>
          </Card>
        </Col>
      </Row>

      {/* Payment Modal */}
      <Modal
        open={paymentModal}
        onCancel={() => setPaymentModal(false)}
        title={`Payment — ${formatCurrency(selectedBill.total)}`}
        onOk={handlePayment}
        okText="Confirm Payment"
        width={480}
      >
        <Radio.Group value={paymentMethod} onChange={(e) => setPaymentMethod(e.target.value)} className="mb-4 w-full">
          <Space direction="vertical" className="w-full">
            <Radio value="cash"><DollarOutlined className="mr-1" /> Cash</Radio>
            <Radio value="promptpay"><QrcodeOutlined className="mr-1" /> PromptPay QR</Radio>
            <Radio value="credit_card"><CreditCardOutlined className="mr-1" /> Credit/Debit Card</Radio>
          </Space>
        </Radio.Group>

        <Divider />

        {paymentMethod === 'cash' && (
          <div>
            <Typography.Text className="block mb-2">Amount Received:</Typography.Text>
            <InputNumber
              size="large"
              value={cashReceived}
              onChange={(v) => setCashReceived(v ?? 0)}
              className="w-full mb-3"
              min={0}
              formatter={(v) => `฿ ${v}`.replace(/\B(?=(\d{3})+(?!\d))/g, ',')}
            />
            <div className="grid grid-cols-4 gap-2 mb-4">
              {[selectedBill.total, 500, 1000, 2000].map((amt) => (
                <Button key={amt} block onClick={() => setCashReceived(amt)}>{formatCurrency(amt)}</Button>
              ))}
            </div>
            {change >= 0 && cashReceived > 0 && (
              <Card className="bg-green-50 text-center">
                <Typography.Text type="secondary">Change</Typography.Text>
                <Typography.Title level={2} className="!mb-0 !text-green-600">{formatCurrency(change)}</Typography.Title>
              </Card>
            )}
          </div>
        )}

        {paymentMethod === 'promptpay' && (
          <div className="text-center">
            <div className="w-48 h-48 mx-auto bg-gray-100 rounded-lg flex items-center justify-center mb-3">
              <QrcodeOutlined className="text-6xl text-gray-400" />
            </div>
            <Typography.Text type="secondary">Scan to pay {formatCurrency(selectedBill.total)}</Typography.Text>
            <Button block type="primary" icon={<CheckCircleOutlined />} className="mt-4" onClick={handlePayment}>
              Payment Received
            </Button>
          </div>
        )}

        {paymentMethod === 'credit_card' && (
          <div className="text-center py-6">
            <CreditCardOutlined className="text-5xl text-gray-400 mb-3" />
            <Typography.Text className="block">Present card to terminal</Typography.Text>
            <Typography.Text type="secondary">Amount: {formatCurrency(selectedBill.total)}</Typography.Text>
            <Input placeholder="Reference #" className="mt-4" />
          </div>
        )}
      </Modal>

      {/* Split Bill Modal */}
      <Modal open={splitModal} onCancel={() => setSplitModal(false)} title="Split Bill" footer={null}>
        <Typography.Text className="block mb-3">Split {formatCurrency(selectedBill.total)} equally:</Typography.Text>
        <InputNumber min={2} max={10} value={splitCount} onChange={(v) => setSplitCount(v ?? 2)} className="w-full mb-4" />
        <Card className="bg-blue-50">
          <div className="text-center">
            <Typography.Text type="secondary">Each person pays:</Typography.Text>
            <Typography.Title level={2} className="!mb-0">{formatCurrency(Math.ceil(selectedBill.total / splitCount))}</Typography.Title>
          </div>
        </Card>
        <Button block type="primary" className="mt-4" onClick={() => { setSplitModal(false); setPaymentModal(true); }}>
          Proceed to Payment
        </Button>
      </Modal>
    </div>
  );
}
