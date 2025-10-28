import React from 'react'
import { productions } from '../../data/productions'
import Ofer from './Ofer'

const Productions = () => {
    return (
        <div className="special-offers">
            <div className="special-offers-wrapper">
            {productions.map((item) => (
              <Ofer key={item.id} offer={item} />
            ))}
          </div>
      </div>
      )
    }

export default Productions