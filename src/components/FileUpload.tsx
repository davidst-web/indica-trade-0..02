import React, { useRef, useState } from 'react';
import { Upload, Image, X, Clock, BarChart3 } from 'lucide-react';

interface FileUploadProps {
  onFileSelect: (file: File) => void;
  isProcessing: boolean;
  uploadedCharts: number;
}

export const FileUpload: React.FC<FileUploadProps> = ({
  onFileSelect,
  isProcessing,
  uploadedCharts
}) => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [selectedImages, setSelectedImages] = useState<File[]>([]);
  const [previewUrls, setPreviewUrls] = useState<string[]>([]);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(event.target.files || []);
    addImages(files);
  };

  const addImages = (files: File[]) => {
    const imageFiles = files.filter(file => file.type.startsWith('image/'));
    const remainingSlots = 8 - selectedImages.length;
    const filesToAdd = imageFiles.slice(0, remainingSlots);

    if (filesToAdd.length > 0) {
      const newImages = [...selectedImages, ...filesToAdd];
      const newUrls = [...previewUrls, ...filesToAdd.map(file => URL.createObjectURL(file))];
      
      setSelectedImages(newImages);
      setPreviewUrls(newUrls);
    }
  };

  const removeImage = (index: number) => {
    URL.revokeObjectURL(previewUrls[index]);
    setSelectedImages(prev => prev.filter((_, i) => i !== index));
    setPreviewUrls(prev => prev.filter((_, i) => i !== index));
  };

  const handleDragOver = (event: React.DragEvent) => {
    event.preventDefault();
  };

  const handleDrop = (event: React.DragEvent) => {
    event.preventDefault();
    const files = Array.from(event.dataTransfer.files);
    addImages(files);
  };

  const triggerFileInput = () => {
    fileInputRef.current?.click();
  };

  const analyzeImages = () => {
    if (selectedImages.length === 0) return;
    
    // Pour l'instant, on analyse la première image
    // Dans une vraie implémentation, on analyserait toutes les images ensemble
    onFileSelect(selectedImages[0]);
  };

  const clearAll = () => {
    previewUrls.forEach(url => URL.revokeObjectURL(url));
    setSelectedImages([]);
    setPreviewUrls([]);
  };

  return (
    <div className="space-y-6">
      {/* Zone d'upload principale */}
      <div
        className={`border-2 border-dashed rounded-lg p-8 text-center transition-colors ${
          isProcessing
            ? 'border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-gray-700'
            : selectedImages.length >= 8
            ? 'border-orange-300 dark:border-orange-600 bg-orange-50 dark:bg-orange-900/20'
            : 'border-gray-300 dark:border-gray-600 hover:border-blue-400 dark:hover:border-blue-500 hover:bg-blue-50 dark:hover:bg-blue-900/20 cursor-pointer'
        }`}
        onDragOver={handleDragOver}
        onDrop={handleDrop}
        onClick={!isProcessing && selectedImages.length < 8 ? triggerFileInput : undefined}
      >
        <Upload className="mx-auto h-12 w-12 text-gray-400 dark:text-gray-500 mb-4" />
        <p className="text-lg font-medium text-gray-900 dark:text-white mb-2">
          {isProcessing 
            ? 'Analyse multi-timeframe en cours...' 
            : selectedImages.length >= 8
            ? 'Maximum 8 images atteint'
            : 'Uploadez vos Charts Multi-Timeframe'
          }
        </p>
        <p className="text-sm text-gray-500 dark:text-gray-400">
          {isProcessing
            ? 'Analyse des différents timeframes pour une vue d\'ensemble complète'
            : selectedImages.length >= 8
            ? 'Supprimez des images pour en ajouter de nouvelles'
            : 'Ajoutez jusqu\'à 8 images de différents timeframes pour une analyse complète'
          }
        </p>
        <p className="text-xs text-gray-400 dark:text-gray-500 mt-2">
          Formats supportés: PNG, JPG, JPEG, WebP
        </p>
      </div>

      <input
        ref={fileInputRef}
        type="file"
        className="hidden"
        accept="image/*,.png,.jpg,.jpeg,.webp"
        onChange={handleFileChange}
        disabled={isProcessing || selectedImages.length >= 8}
        multiple
      />

      {/* Compteur et statut */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-2">
            <BarChart3 className="w-5 h-5 text-blue-600 dark:text-blue-400" />
            <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
              {selectedImages.length}/8 images sélectionnées
            </span>
          </div>
          
          {uploadedCharts > 0 && (
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-green-500 rounded-full"></div>
              <span className="text-sm text-green-700 dark:text-green-300">
                {uploadedCharts} analyse{uploadedCharts > 1 ? 's' : ''} effectuée{uploadedCharts > 1 ? 's' : ''}
              </span>
            </div>
          )}
        </div>

        {selectedImages.length > 0 && (
          <div className="flex space-x-2">
            <button
              onClick={clearAll}
              disabled={isProcessing}
              className="px-3 py-2 text-sm bg-gray-600 text-white rounded-lg hover:bg-gray-700 disabled:opacity-50 transition-colors duration-200"
            >
              Tout effacer
            </button>
            <button
              onClick={analyzeImages}
              disabled={isProcessing || selectedImages.length === 0}
              className="px-4 py-2 text-sm bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 transition-colors duration-200 flex items-center space-x-2"
            >
              <Clock className="w-4 h-4" />
              <span>Analyser ({selectedImages.length})</span>
            </button>
          </div>
        )}
      </div>

      {/* Aperçu des images sélectionnées */}
      {selectedImages.length > 0 && (
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6">
          <h4 className="text-lg font-bold text-gray-900 dark:text-white mb-4 flex items-center">
            <Image className="w-5 h-5 mr-2" />
            Images Sélectionnées pour Analyse Multi-Timeframe
          </h4>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {selectedImages.map((file, index) => (
              <div key={index} className="relative group">
                <div className="aspect-video bg-gray-100 dark:bg-gray-700 rounded-lg overflow-hidden">
                  <img
                    src={previewUrls[index]}
                    alt={file.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                
                <button
                  onClick={() => removeImage(index)}
                  disabled={isProcessing}
                  className="absolute -top-2 -right-2 w-6 h-6 bg-red-500 text-white rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200 hover:bg-red-600 disabled:opacity-50"
                >
                  <X className="w-3 h-3" />
                </button>
                
                <div className="mt-2">
                  <p className="text-xs text-gray-600 dark:text-gray-400 truncate">
                    {file.name}
                  </p>
                  <p className="text-xs text-gray-500 dark:text-gray-500">
                    {(file.size / 1024 / 1024).toFixed(1)} MB
                  </p>
                </div>
              </div>
            ))}
            
            {/* Slots vides */}
            {Array.from({ length: 8 - selectedImages.length }).map((_, index) => (
              <div
                key={`empty-${index}`}
                className="aspect-video border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-lg flex items-center justify-center cursor-pointer hover:border-blue-400 dark:hover:border-blue-500 transition-colors duration-200"
                onClick={triggerFileInput}
              >
                <div className="text-center">
                  <Upload className="w-6 h-6 text-gray-400 mx-auto mb-1" />
                  <p className="text-xs text-gray-500 dark:text-gray-500">
                    Timeframe {selectedImages.length + index + 1}
                  </p>
                </div>
              </div>
            ))}
          </div>
          
          {/* Conseils pour l'analyse multi-timeframe */}
          <div className="mt-4 p-4 bg-blue-50 dark:bg-blue-900/30 rounded-lg border border-blue-200 dark:border-blue-700">
            <h5 className="font-medium text-blue-900 dark:text-blue-100 mb-2">
              💡 Conseils pour une analyse multi-timeframe optimale:
            </h5>
            <ul className="text-sm text-blue-700 dark:text-blue-300 space-y-1">
              <li>• Incluez différents timeframes (1m, 5m, 15m, 1h, 4h, 1d)</li>
              <li>• Utilisez le même symbole pour toutes les images</li>
              <li>• Assurez-vous que les images sont claires et lisibles</li>
              <li>• L'ordre des images n'a pas d'importance</li>
            </ul>
          </div>
        </div>
      )}
    </div>
  );
};