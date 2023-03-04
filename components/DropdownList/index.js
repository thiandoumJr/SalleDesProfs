import React, { useState } from 'react';
import { View } from 'react-native';
import SelectList from 'react-native-dropdown-select-list';

const DropdownList = () => {
  const [selected, setSelected] = useState(null); 
  const data = [
    { key: "1", label: "Dakar" }, 
    { key: "2", label: "Thies" },
    { key: "3", label: "Zinguinchor" }
  ];
  return (
    <View style={{ paddingHorizontal: 10, paddingVertical: 10, flex: 1 }}>
      <SelectList
        data={data}
        onSelect={(item) => setSelected(item.label)} 
        boxStyle={{ backgroundColor: 'white', width: 100, borderWidth: 0 }} 
        placeholder="ville"
        selected={selected}
      />
    </View>
  )
};

export default DropdownList;
