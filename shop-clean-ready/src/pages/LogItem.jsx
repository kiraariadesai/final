import { useState } from 'react'
import Header from '../components/Header.jsx'
import Footer from '../components/Footer.jsx'
import ResultBox from '../components/ResultBox.jsx'
import ItemTypeIcon from '../components/ItemTypeIcon.jsx'
import { calculateCarbon, MATERIALS, ITEM_TYPES } from '../data/carbonData.js'

export default function LogItem() {
  const [name, setName] = useState('')
  const [type, setType] = useState('Other')
  const [material, setMaterial] = useState('')
  const [weightGrams, setWeightGrams] = useState('')
  const [purchaseType, setPurchaseType] = useState('new')
  const [result, setResult] = useState(null)

  function handleCalculate() {
    if (!material) {
      alert('Please select a material.')
      return
    }
    if (!weightGrams || Number(weightGrams) <= 0) {
      alert('Please enter the item\'s weight in grams.')
      return
    }

    const co2 = calculateCarbon(Number(weightGrams), material, purchaseType)
    setResult(co2)

    setTimeout(() => {
      document.getElementById('result-box')?.scrollIntoView({ behavior: 'smooth' })
    }, 100)
  }

  const itemData = {
    name: name.trim() || 'Unnamed item',
    type,
    material,
    weightGrams: Number(weightGrams),
    purchaseType,
  }

  return (
    <>
      <Header />

      <main id="content">

        <h2>LOG A NEW ITEM</h2>
        <p className="page-lead">
          Enter your item's details below. The calculator only needs three things:
          material, weight, and whether it's new or second-hand.
        </p>

        <div className="form-section">
          <div className="form-group">
            <label htmlFor="item-name">
              Item Name <span className="label-optional">(optional)</span>
            </label>
            <input
              type="text"
              id="item-name"
              placeholder="e.g. Black denim jacket"
              value={name}
              onChange={e => setName(e.target.value)}
            />
          </div>

          <div className="form-group">
            <label>
              Item Type <span className="label-optional">(optional)</span>
            </label>
            <p className="form-hint type-picker-hint">Tap a category to tag your item for your closet.</p>
            <div className="type-picker" role="group" aria-label="Item type">
              {ITEM_TYPES.map(t => (
                <button
                  key={t}
                  type="button"
                  className={`type-picker-btn ${type === t ? 'active' : ''}`}
                  onClick={() => setType(t)}
                >
                  <ItemTypeIcon type={t} size={26} />
                  <span>{t}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="material">Material *</label>
            <select id="material" value={material} onChange={e => setMaterial(e.target.value)}>
              <option value="">Select material...</option>
              {MATERIALS.map(m => <option key={m}>{m}</option>)}
            </select>
            <p className="form-hint">Check the tag inside your clothing, it lists the fabric content.</p>
          </div>

          <div className="form-group">
            <label htmlFor="item-weight">Approx. Weight (grams) *</label>
            <input
              type="number"
              id="item-weight"
              placeholder="e.g. 300"
              min="1"
              value={weightGrams}
              onChange={e => setWeightGrams(e.target.value)}
            />
            <p className="form-hint">
              Not sure? &nbsp;
              T-shirt ~200g &nbsp;&bull;&nbsp;
              Jeans ~600g &nbsp;&bull;&nbsp;
              Sweater ~500g &nbsp;&bull;&nbsp;
              Jacket ~900g
            </p>
          </div>

          <div className="form-group">
            <label>Purchase Type *</label>
            <div className="radio-group">
              <input
                type="radio" id="type-new" name="purchase-type"
                value="new" checked={purchaseType === 'new'}
                onChange={() => setPurchaseType('new')}
              />
              <label htmlFor="type-new">New / Retail</label>

              <input
                type="radio" id="type-used" name="purchase-type"
                value="used" checked={purchaseType === 'used'}
                onChange={() => setPurchaseType('used')}
              />
              <label htmlFor="type-used">Second-hand / Thrifted</label>
            </div>
            <p className="form-hint">
              Second-hand items have a much lower footprint, the fabric already exists,
              so no new production emissions.
            </p>
          </div>

          <button className="btn-submit" onClick={handleCalculate}>
            Calculate Carbon Footprint →
          </button>
        </div>

        {result !== null && (
          <div id="result-box">
            <ResultBox co2={result} purchaseType={purchaseType} itemData={itemData} />
          </div>
        )}

      </main>

      <Footer />
    </>
  )
}
