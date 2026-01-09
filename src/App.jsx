import './App.css'
import { useState } from 'react'
import { Form, Input, Button, Card, Typography, Space } from 'antd'
import FormItem from 'antd/es/form/FormItem'

const { Title, Text } = Typography
function App() {
  const [name, setName] = useState('')
  const [description, setDescriprion] = useState('')
  const [submitted, setSubmitted] = useState(null)

  const handleNameChange = (e) => setName(e.target.value)
  const handleDescriptionChange = (e) => setDescriprion(e.target.value)

  const handleSubmit = () => {
    setSubmitted({ name, description })
  }
  return (
    <div>
      <Title level={2}>Форма с использованием Ant.</Title>
      <Form onFinish={handleSubmit}>
        <FormItem label="Name" required>
          <Input
            value={name}
            onChange={handleNameChange}
            placeholder="Enter name"
          ></Input>
        </FormItem>
        <FormItem label="Description" required>
          <Input.TextArea
            value={description}
            onChange={handleDescriptionChange}
            placeholder="Enter description"
          ></Input.TextArea>
        </FormItem>
        <Button htmlType="submit" type="primary">
          Submit
        </Button>
      </Form>
      {submitted && (
        <Space direction="vertical">
          <Card>
            <Text strong>Name:</Text>
            <Text>{submitted.name}</Text>
            <br />
            <Text strong>Description:</Text>{' '}
            <Text>{submitted.description}</Text>
          </Card>
        </Space>
      )}
    </div>
  )
}

export default App
