import React from 'react';
import { Navigate } from 'react-router-dom';

// Legacy route retained so old links resolve safely without implying a completed purchase.
const SubscriptionSuccessPage: React.FC = () => <Navigate to="/subscribe/concept" replace />;

export default SubscriptionSuccessPage;
