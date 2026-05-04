from flask import Flask, request, jsonify, abort
from model import CreditRiskModel
from markupsafe import escape


app = Flask(__name__)

requiredInputs = ["RevolvingUtilizationOfUnsecuredLines"]

@app.route('/', methods=['POST'])
def hello():
    data = request.get_json()
    columns = CreditRiskModel.getInputColumns()
    print(len(data.keys()), len(columns))
    if len(data.keys()) != len(columns):
        abort(400)
    for key in data.keys():
        if key not in columns:
            abort(400)

    
    return {
        "score": CreditRiskModel.getScore(data)
    }

    
    

if __name__ == '__main__':
    # model = ÷Model()
    app.run()