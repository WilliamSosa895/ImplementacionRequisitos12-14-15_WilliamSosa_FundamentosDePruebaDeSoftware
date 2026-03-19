const metricsState = {
  successfulFirstAttempts: 0,
  totalValidations: 0
};

const registerIdentityVerificationValidationMetric = ({ firstAttempt, success }) => {
  metricsState.totalValidations += 1;
  if (success && firstAttempt) {
    metricsState.successfulFirstAttempts += 1;
  }
};

const getIdentityVerificationMetrics = () => {
  const rate =
    metricsState.totalValidations === 0
      ? 0
      : metricsState.successfulFirstAttempts / metricsState.totalValidations;

  return {
    ...metricsState,
    firstAttemptSuccessRate: Number(rate.toFixed(4))
  };
};

const resetIdentityVerificationMetrics = () => {
  metricsState.successfulFirstAttempts = 0;
  metricsState.totalValidations = 0;
};

export {
  registerIdentityVerificationValidationMetric,
  getIdentityVerificationMetrics,
  resetIdentityVerificationMetrics
};