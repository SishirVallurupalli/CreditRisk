import pandas as pd
import re
from sklearn.model_selection import train_test_split
import lightgbm as lgb
from sklearn.metrics import roc_auc_score

class Model:
    def __init__(self) -> None:
        # Classifier for modelling
        train = pd.read_csv("Data/cs-training.csv")
        test = pd.read_csv("Data/cs-test.csv")
        train = train.loc[:, ~train.columns.str.contains('^Unnamed')]
        print(train.columns)

        # checking null value
        for attribute in train.columns:
            print("column", attribute, "null \t:", train[attribute].isnull().sum())
            if train[attribute].isnull().sum() > 0:
                train[attribute] = train[attribute].fillna(0)
            
        for attribute in train.columns:    
            print("After column", attribute, "null \t:", train[attribute].isnull().sum())


        def clean_columns(df):
            df.columns = [re.sub(r'[^A-Za-z0-9_]+', '', col) for col in df.columns]
            return df

        train = clean_columns(train)
        test = clean_columns(test)

        
        X = train.drop(["SeriousDlqin2yrs"], axis=1)
        # X = X.drop('Unnamed', axis=1, inplace=True)
        # print(X)
        y = train["SeriousDlqin2yrs"]  # adjust if different
        # print(y)
        self.inputCollumns = X.columns.to_list()


        X_train, X_val, y_train, y_val = train_test_split(
            X, y, test_size=0.2, stratify=y, random_state=42
        )


        self.model = lgb.LGBMClassifier(
            n_estimators=500,
            learning_rate=0.05,
            class_weight="balanced"
        )

        self.model.fit(X_train, y_train)


        y_probs = self.model.predict_proba(X_val)[:, 1]

        print("ROC-AUC:", roc_auc_score(y_val, y_probs))
        
    
    def getInputColumns(self) -> set[str]:
        return set(self.inputCollumns)
    
    def getScore(self, data):
        sample = pd.DataFrame([data])
        sample = sample[self.inputCollumns]
        prob = self.model.predict_proba(sample)[0][1]
        return prob
        

CreditRiskModel = Model()