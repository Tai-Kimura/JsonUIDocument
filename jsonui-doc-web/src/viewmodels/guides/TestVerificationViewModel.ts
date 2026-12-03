// ViewModel for Guides > Test verification records.

import { AppRouterInstance } from "next/dist/shared/lib/app-router-context.shared-runtime";
import { TestVerificationData } from "@/generated/data/TestVerificationData";
import { CollectionDataSource } from "@/generated/data/CollectionDataSource";
import { StringManager } from "@/generated/StringManager";

interface NextReadCell {
  id: string;
  titleKey: string;
  descriptionKey: string;
  url: string;
  onNavigate: () => void;
}

export class TestVerificationViewModel {
  protected router: AppRouterInstance;
  protected _getData: () => TestVerificationData;
  protected _setData: (
    data: TestVerificationData | ((prev: TestVerificationData) => TestVerificationData),
  ) => void;

  get data(): TestVerificationData { return this._getData(); }

  constructor(
    router: AppRouterInstance,
    getData: () => TestVerificationData,
    setData: (
      data: TestVerificationData | ((prev: TestVerificationData) => TestVerificationData),
    ) => void,
  ) {
    this.router = router;
    this._getData = getData;
    this._setData = setData;
    this.initializeEventHandlers();
    this.onAppear();
  }

  updateData = (updates: Partial<TestVerificationData>) => {
    this._setData((prev) => ({ ...prev, ...updates }));
  };

  setVars = (vars: Partial<TestVerificationData>) => { this.updateData(vars); };

  protected initializeEventHandlers = () => {
    this.updateData({
      onNavigateGuides: () => this.navigate("/guides"),
    });
  };

  onAppear = () => {
    this.updateData({ nextReadLinks: this.asCollection(this.buildNextReads(this.sDefault)) });
  };

  mountLanguage = (): void => {
    this.updateData({ nextReadLinks: this.asCollection(this.buildNextReads(this.s)) });
  };

  private buildNextReads = (lookup: (key: string) => string): NextReadCell[] => [
    {
      id: "next_tests",
      titleKey: lookup("next_tests_title"),
      descriptionKey: lookup("next_tests_description"),
      url: "/guides/branch-tests",
      onNavigate: () => this.navigate("/guides/branch-tests"),
    },
    {
      id: "next_unit",
      titleKey: lookup("next_unit_title"),
      descriptionKey: lookup("next_unit_description"),
      url: "/guides/unit-contracts",
      onNavigate: () => this.navigate("/guides/unit-contracts"),
    },
    {
      id: "next_gaps",
      titleKey: lookup("next_gaps_title"),
      descriptionKey: lookup("next_gaps_description"),
      url: "/guides/contract-gaps",
      onNavigate: () => this.navigate("/guides/contract-gaps"),
    },
  ];

  navigate = (url: string): void => { this.router.push(url); };

  private s = (key: string): string =>
    StringManager.getString(`guides_test_verification_${key}`);

  private sDefault = (key: string): string =>
    StringManager.getDefaultString(`guides_test_verification_${key}`);

  private asCollection = <T>(items: T[]): CollectionDataSource<T> => {
    return new CollectionDataSource<T>([{ cells: { data: items } }]);
  };
}
