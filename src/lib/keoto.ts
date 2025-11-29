/**
 * Keoto API Integration
 * Documentação: https://docs.keoto.com
 */

const KEOTO_API_URL = 'https://api.keoto.com/v1';
const KEOTO_TOKEN = process.env.NEXT_PUBLIC_KEOTO_TOKEN;

export interface KeotoSubscription {
  id: string;
  customerId: string;
  planId: string;
  status: 'active' | 'canceled' | 'expired' | 'pending';
  startDate: string;
  endDate: string;
  amount: number;
  currency: string;
}

export interface KeotoCustomer {
  id: string;
  email: string;
  name: string;
  phone?: string;
  createdAt: string;
}

/**
 * Verifica o status de uma assinatura
 */
export async function checkSubscriptionStatus(customerId: string): Promise<KeotoSubscription | null> {
  try {
    const response = await fetch(`${KEOTO_API_URL}/subscriptions/${customerId}`, {
      method: 'GET',
      headers: {
        'Authorization': `Bearer ${KEOTO_TOKEN}`,
        'Content-Type': 'application/json',
      },
    });

    if (!response.ok) {
      console.error('Erro ao verificar assinatura:', response.statusText);
      return null;
    }

    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Erro na requisição:', error);
    return null;
  }
}

/**
 * Cria um novo cliente na Keoto
 */
export async function createCustomer(email: string, name: string, phone?: string): Promise<KeotoCustomer | null> {
  try {
    const response = await fetch(`${KEOTO_API_URL}/customers`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${KEOTO_TOKEN}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        email,
        name,
        phone,
      }),
    });

    if (!response.ok) {
      console.error('Erro ao criar cliente:', response.statusText);
      return null;
    }

    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Erro na requisição:', error);
    return null;
  }
}

/**
 * Cancela uma assinatura
 */
export async function cancelSubscription(subscriptionId: string): Promise<boolean> {
  try {
    const response = await fetch(`${KEOTO_API_URL}/subscriptions/${subscriptionId}/cancel`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${KEOTO_TOKEN}`,
        'Content-Type': 'application/json',
      },
    });

    return response.ok;
  } catch (error) {
    console.error('Erro ao cancelar assinatura:', error);
    return false;
  }
}

/**
 * Lista todas as assinaturas de um cliente
 */
export async function listCustomerSubscriptions(customerId: string): Promise<KeotoSubscription[]> {
  try {
    const response = await fetch(`${KEOTO_API_URL}/customers/${customerId}/subscriptions`, {
      method: 'GET',
      headers: {
        'Authorization': `Bearer ${KEOTO_TOKEN}`,
        'Content-Type': 'application/json',
      },
    });

    if (!response.ok) {
      console.error('Erro ao listar assinaturas:', response.statusText);
      return [];
    }

    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Erro na requisição:', error);
    return [];
  }
}

/**
 * Webhook handler para eventos da Keoto
 */
export async function handleKeotoWebhook(event: any) {
  switch (event.type) {
    case 'subscription.created':
      console.log('Nova assinatura criada:', event.data);
      // Adicione sua lógica aqui
      break;
    
    case 'subscription.canceled':
      console.log('Assinatura cancelada:', event.data);
      // Adicione sua lógica aqui
      break;
    
    case 'subscription.expired':
      console.log('Assinatura expirada:', event.data);
      // Adicione sua lógica aqui
      break;
    
    case 'payment.succeeded':
      console.log('Pagamento bem-sucedido:', event.data);
      // Adicione sua lógica aqui
      break;
    
    case 'payment.failed':
      console.log('Pagamento falhou:', event.data);
      // Adicione sua lógica aqui
      break;
    
    default:
      console.log('Evento não tratado:', event.type);
  }
}

/**
 * Verifica se o usuário tem uma assinatura ativa
 */
export async function hasActiveSubscription(customerId: string): Promise<boolean> {
  const subscription = await checkSubscriptionStatus(customerId);
  return subscription?.status === 'active';
}
