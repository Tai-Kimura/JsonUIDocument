"use client";

import { useEffect, useRef, useState } from "react";
import { AppRouterInstance } from "next/dist/shared/lib/app-router-context.shared-runtime";
import {
  TestVerificationData,
  createTestVerificationData,
} from "@/generated/data/TestVerificationData";
import { TestVerificationViewModel } from "@/viewmodels/guides/TestVerificationViewModel";

const LANGUAGE_EVENT = "jsonui:languagechange";

export function useTestVerificationViewModel(router: AppRouterInstance) {
  const [data, setData] = useState<TestVerificationData>(createTestVerificationData());
  const dataRef = useRef(data);
  dataRef.current = data;

  const viewModelRef = useRef<TestVerificationViewModel | null>(null);
  if (!viewModelRef.current) {
    viewModelRef.current = new TestVerificationViewModel(router, () => dataRef.current, setData);
  }

  useEffect(() => {
    viewModelRef.current?.mountLanguage();
    if (typeof window === "undefined") return;
    const onLang = () => viewModelRef.current?.mountLanguage();
    window.addEventListener(LANGUAGE_EVENT, onLang);
    return () => window.removeEventListener(LANGUAGE_EVENT, onLang);
  }, []);

  const setVars = (vars: Partial<TestVerificationData>) => {
    viewModelRef.current?.setVars(vars);
  };

  return { data, viewModel: viewModelRef.current, setVars };
}
