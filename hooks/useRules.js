// Custom hook for rules management
import { useState, useEffect, useCallback } from 'react';
import storageService from '../services/storageService';

export const useRules = () => {
  const [rules, setRules] = useState([]);
  const [loading, setLoading] = useState(true);

  // Load rules from storage
  const loadRules = useCallback(async () => {
    try {
      setLoading(true);
      const loadedRules = await storageService.getRules();
      setRules(loadedRules);
    } catch (error) {
      console.error('Failed to load rules:', error);
    } finally {
      setLoading(false);
    }
  }, []);

  // Add or update a rule
  const saveRule = useCallback(async (rule) => {
    try {
      await storageService.saveRule(rule);
      await loadRules();
      return true;
    } catch (error) {
      console.error('Failed to save rule:', error);
      return false;
    }
  }, [loadRules]);

  // Delete a rule
  const deleteRule = useCallback(async (ruleId) => {
    try {
      await storageService.deleteRule(ruleId);
      await loadRules();
      return true;
    } catch (error) {
      console.error('Failed to delete rule:', error);
      return false;
    }
  }, [loadRules]);

  // Toggle rule enabled status
  const toggleRule = useCallback(async (ruleId) => {
    try {
      const rule = rules.find(r => r.id === ruleId);
      if (rule) {
        await storageService.saveRule({ ...rule, enabled: !rule.enabled });
        await loadRules();
      }
      return true;
    } catch (error) {
      console.error('Failed to toggle rule:', error);
      return false;
    }
  }, [rules, loadRules]);

  // Load rules on mount
  useEffect(() => {
    loadRules();
  }, [loadRules]);

  return {
    rules,
    loading,
    loadRules,
    saveRule,
    deleteRule,
    toggleRule
  };
};
